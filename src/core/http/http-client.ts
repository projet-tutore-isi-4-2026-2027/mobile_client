import { AppError } from '../errors/app-error';

type Service = 'identity' | 'accounts';

type AuthHooks = {
  getAccessToken: () => Promise<string | null>;
  refreshTokens: () => Promise<string | null>;
};

type RequestOptions = {
  service?: Service;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  authenticated?: boolean;
};

const baseUrls: Record<Service, string> = {
  identity: process.env.EXPO_PUBLIC_IDENTITY_URL ?? 'http://10.0.2.2:8081',
  accounts: process.env.EXPO_PUBLIC_ACCOUNTS_URL ?? 'http://10.0.2.2:8082',
};

const TIMEOUT_MS = 15000;

let authHooks: AuthHooks | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export const configureAuthHooks = (hooks: AuthHooks) => {
  authHooks = hooks;
};

const send = async (path: string, options: RequestOptions, accessToken: string | null) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${baseUrls[options.service ?? 'identity']}/api/v1${path}`, {
      method: options.method ?? 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Accept-Language': 'fr',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new AppError('NETWORK_ERROR');
  } finally {
    clearTimeout(timer);
  }
};

const refreshOnce = () => {
  if (!refreshInFlight) {
    refreshInFlight = authHooks!.refreshTokens().finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
};

const readBody = async (response: Response) => {
  try {
    const text = await response.text();
    return text ? JSON.parse(text) : undefined;
  } catch {
    return undefined;
  }
};

export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const authenticated = options.authenticated ?? false;
  let token = authenticated && authHooks ? await authHooks.getAccessToken() : null;
  let response = await send(path, options, token);

  if (response.status === 401 && authenticated && authHooks) {
    token = await refreshOnce();
    if (token) response = await send(path, options, token);
  }

  const body = await readBody(response);
  if (!response.ok) {
    throw new AppError(body?.code ?? 'UNKNOWN_ERROR', response.status, {
      remainingAttempts: body?.remainingAttempts,
      retryAfterSeconds: body?.retryAfterSeconds,
    });
  }
  return body as T;
};
