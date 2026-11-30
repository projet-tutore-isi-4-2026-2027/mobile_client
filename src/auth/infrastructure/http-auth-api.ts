import { request } from '../../core/http/http-client';
import { AuthApi, CodeDelivery, Tokens } from '../application/ports/auth-api.port';

type TokenResponse = {
  accessToken: string;
  refreshToken: string;
};

const device = { clientType: 'MOBILE', platform: 'ANDROID' };
const locale = 'fr';

const toTokens = ({ accessToken, refreshToken }: TokenResponse): Tokens => ({ accessToken, refreshToken });

export class HttpAuthApi implements AuthApi {
  registerWithEmail(email: string, password: string): Promise<CodeDelivery> {
    return request<CodeDelivery>('/auth/email-registrations', {
      method: 'POST',
      body: { email, password, locale },
    });
  }

  requestEmailCode(email: string): Promise<CodeDelivery> {
    return request<CodeDelivery>('/auth/email-codes', { method: 'POST', body: { email, locale } });
  }

  async verifyEmail(email: string, code: string): Promise<Tokens> {
    return toTokens(
      await request<TokenResponse>('/auth/email-verifications', {
        method: 'POST',
        body: { email, code, device },
      }),
    );
  }

  async loginWithEmail(email: string, password: string): Promise<Tokens> {
    return toTokens(
      await request<TokenResponse>('/auth/email-sessions', {
        method: 'POST',
        body: { email, password, device },
      }),
    );
  }

  async loginWithGoogle(idToken: string): Promise<Tokens> {
    return toTokens(
      await request<TokenResponse>('/auth/google-sessions', {
        method: 'POST',
        body: { idToken, locale, device },
      }),
    );
  }

  async refreshTokens(refreshToken: string): Promise<Tokens> {
    return toTokens(
      await request<TokenResponse>('/auth/token-refreshes', {
        method: 'POST',
        body: { refreshToken },
      }),
    );
  }

  async logout(): Promise<void> {
    await request<void>('/sessions/current', { method: 'DELETE', authenticated: true });
  }
}
