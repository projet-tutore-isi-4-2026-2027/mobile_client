import { env } from '../config/env';
import { AppError, FieldError } from '../errors/app-error';
import { currentLanguage } from '../i18n/language.store';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Branché par le contexte auth (auth.module.ts) : le cœur ne connaît pas le stockage des jetons. */
export type AuthHooks = {
  getAccessToken: () => Promise<string | null>;
  /** Rafraîchit la paire de jetons ; null si la session est perdue ou le réseau absent. */
  refreshTokens: () => Promise<string | null>;
};

export type RequestOptions = {
  method?: HttpMethod;
  /** Corps JSON. */
  body?: unknown;
  /** Corps multipart (envoi de fichier) ; remplace body. */
  formData?: FormData;
  /** Ajoute le jeton d'accès, rafraîchi puis rejoué une fois sur 401 (22.3). */
  authenticated?: boolean;
  headers?: Record<string, string>;
};

export type HttpResponse<T> = {
  status: number;
  headers: Headers;
  data: T;
};

type ProblemDetails = {
  code?: string;
  errors?: { field?: string; code?: string }[];
  retryAfterSeconds?: number;
  remainingAttempts?: number;
};

const TIMEOUT_MS = 15_000;

let authHooks: AuthHooks | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export const configureAuthHooks = (hooks: AuthHooks) => {
  authHooks = hooks;
};

/** En-tête Authorization du jeton courant, pour les ressources chargées hors de request() (images). */
export const authorizationHeaders = async (): Promise<Record<string, string>> => {
  const token = authHooks ? await authHooks.getAccessToken() : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/** Adresse absolue d'un chemin renvoyé par le serveur (photoUrl commence par /api/v1). */
export const absoluteUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${env.gatewayUrl}${path}`;

const sendOnce = async (path: string, options: RequestOptions, accessToken: string | null) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const headers: Record<string, string> = {
    Accept: 'application/json, application/problem+json',
    'Accept-Language': currentLanguage(),
    ...options.headers,
  };
  if (options.body !== undefined && !options.formData) headers['Content-Type'] = 'application/json';
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  try {
    return await fetch(`${env.apiBaseUrl}${path}`, {
      method: options.method ?? 'GET',
      signal: controller.signal,
      headers,
      body:
        options.formData ?? (options.body !== undefined ? JSON.stringify(options.body) : undefined),
    });
  } catch {
    throw new AppError('NETWORK_ERROR');
  } finally {
    clearTimeout(timer);
  }
};

/** Une seule demande de rafraîchissement à la fois ; les autres requêtes l'attendent (22.3). */
const refreshOnce = () => {
  if (!authHooks) return Promise.resolve(null);
  if (!refreshInFlight) {
    refreshInFlight = authHooks.refreshTokens().finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
};

const readBody = async (response: Response): Promise<unknown> => {
  try {
    const text = await response.text();
    return text ? JSON.parse(text) : undefined;
  } catch {
    return undefined;
  }
};

const toAppError = (response: Response, body: unknown): AppError => {
  const problem = (body ?? {}) as ProblemDetails;
  const retryHeader = Number(response.headers.get('Retry-After'));
  const fieldErrors: FieldError[] = (problem.errors ?? [])
    .filter((e) => e.field && e.code)
    .map((e) => ({ field: e.field!, code: e.code! }));

  // La passerelle répond 401 sans corps quand le jeton est absent, invalide ou expiré
  const code = problem.code ?? (response.status === 401 ? 'AUTH_UNAUTHENTICATED' : 'UNKNOWN_ERROR');
  return new AppError(code, response.status, {
    retryAfterSeconds: problem.retryAfterSeconds ?? (retryHeader > 0 ? retryHeader : undefined),
    remainingAttempts: problem.remainingAttempts,
    fieldErrors,
  });
};

/** Appel à la passerelle, avec le statut et les en-têtes de la réponse (ETag...). */
export const send = async <T>(
  path: string,
  options: RequestOptions = {},
): Promise<HttpResponse<T>> => {
  const authenticated = options.authenticated ?? false;
  let token = authenticated && authHooks ? await authHooks.getAccessToken() : null;
  let response = await sendOnce(path, options, token);

  if (response.status === 401 && authenticated) {
    token = await refreshOnce();
    if (token) response = await sendOnce(path, options, token);
  }

  const body = await readBody(response);
  if (!response.ok) throw toAppError(response, body);
  return { status: response.status, headers: response.headers, data: body as T };
};

/** Appel à la passerelle qui ne renvoie que le corps. */
export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> =>
  (await send<T>(path, options)).data;
