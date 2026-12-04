import { request } from '@/core/http/http-client';
import type { Language } from '@/core/i18n';
import type {
  AuthApi,
  AuthSession,
  CodeDelivery,
  UserRole,
} from '../../application/ports/auth-api.port';
import { deviceName } from '../device/device-name';

/** AuthTokensResponse d'identity. */
type AuthTokensResponse = {
  tokenType: string;
  accessToken: string;
  accessTokenExpiresInSeconds: number;
  refreshToken: string;
  refreshTokenExpiresInSeconds: number;
  user: { id: string; role: UserRole };
  newUser: boolean;
};

type CodeDeliveryResponse = {
  expirationDelaySeconds?: number;
};

const DEFAULT_CODE_VALIDITY_SECONDS = 300;

const toSession = (response: AuthTokensResponse): AuthSession => ({
  tokens: { accessToken: response.accessToken, refreshToken: response.refreshToken },
  userId: response.user.id,
  role: response.user.role,
  newUser: response.newUser,
});

const toDelivery = (response: CodeDeliveryResponse | undefined): CodeDelivery => ({
  expirationDelaySeconds: response?.expirationDelaySeconds ?? DEFAULT_CODE_VALIDITY_SECONDS,
});

/** Routes d'Identité et accès, appelées par la passerelle (/api/v1/auth/**, /api/v1/identities/**). */
export class HttpAuthApi implements AuthApi {
  async requestPhoneCode(phoneNumber: string, locale: Language): Promise<CodeDelivery> {
    return toDelivery(
      await request<CodeDeliveryResponse>('/auth/phone/code', {
        method: 'POST',
        body: { phoneNumber, locale },
      }),
    );
  }

  async loginWithPhone(phoneNumber: string, code: string): Promise<AuthSession> {
    return toSession(
      await request<AuthTokensResponse>('/auth/phone/verification', {
        method: 'POST',
        body: { phoneNumber, code, deviceName: deviceName() },
      }),
    );
  }

  async registerWithEmail(
    email: string,
    password: string,
    locale: Language,
  ): Promise<CodeDelivery> {
    return toDelivery(
      await request<CodeDeliveryResponse>('/auth/email/registration', {
        method: 'POST',
        body: { email, password, locale },
      }),
    );
  }

  async requestEmailCode(email: string, locale: Language): Promise<CodeDelivery> {
    return toDelivery(
      await request<CodeDeliveryResponse>('/auth/email/verification-code', {
        method: 'POST',
        body: { email, locale },
      }),
    );
  }

  async verifyEmail(email: string, code: string): Promise<AuthSession> {
    return toSession(
      await request<AuthTokensResponse>('/auth/email/verification', {
        method: 'POST',
        body: { email, code, deviceName: deviceName() },
      }),
    );
  }

  async loginWithEmail(email: string, password: string): Promise<AuthSession> {
    return toSession(
      await request<AuthTokensResponse>('/auth/email/login', {
        method: 'POST',
        body: { email, password, deviceName: deviceName() },
      }),
    );
  }

  async loginWithGoogle(idToken: string): Promise<AuthSession> {
    return toSession(
      await request<AuthTokensResponse>('/auth/google', {
        method: 'POST',
        body: { idToken, deviceName: deviceName() },
      }),
    );
  }

  async refreshTokens(refreshToken: string): Promise<AuthSession> {
    return toSession(
      await request<AuthTokensResponse>('/auth/tokens/refresh', {
        method: 'POST',
        body: { refreshToken },
      }),
    );
  }

  async logout(): Promise<void> {
    await request<void>('/auth/logout', { method: 'POST', authenticated: true });
  }

  async requestPasswordReset(email: string, locale: Language): Promise<void> {
    await request<void>('/auth/password-reset-requests', {
      method: 'POST',
      body: { email, locale },
    });
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await request<void>('/identities/me/password', {
      method: 'PUT',
      body: { currentPassword, newPassword },
      authenticated: true,
    });
  }
}
