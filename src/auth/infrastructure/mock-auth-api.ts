import { AppError } from '../../core/errors/app-error';
import { AuthApi, CodeDelivery, Tokens } from '../application/ports/auth-api.port';
import { GoogleIdentity } from '../application/ports/google-identity.port';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const delivery: CodeDelivery = { expiresInSeconds: 300, resendAvailableInSeconds: 60 };

const fakeTokens = (): Tokens => ({
  accessToken: `access-${Date.now()}`,
  refreshToken: `refresh-${Date.now()}`,
});

export class MockAuthApi implements AuthApi {
  async registerWithEmail(email: string): Promise<CodeDelivery> {
    await wait(500);
    if (email === 'used@test.com') throw new AppError('IDENTITY_EMAIL_ALREADY_USED', 409);
    return delivery;
  }

  async requestEmailCode(): Promise<CodeDelivery> {
    await wait(300);
    return delivery;
  }

  async verifyEmail(_email: string, code: string): Promise<Tokens> {
    await wait(500);
    if (code !== '123456') throw new AppError('AUTH_INVALID_CODE', 422, { remainingAttempts: 4 });
    return fakeTokens();
  }

  async loginWithEmail(email: string, password: string): Promise<Tokens> {
    await wait(500);
    if (email === 'unverified@test.com') throw new AppError('AUTH_EMAIL_NOT_VERIFIED', 403);
    if (password !== 'password123') throw new AppError('AUTH_INVALID_CREDENTIALS', 401);
    return fakeTokens();
  }

  async loginWithGoogle(): Promise<Tokens> {
    await wait(300);
    return fakeTokens();
  }

  async refreshTokens(): Promise<Tokens> {
    await wait(300);
    return fakeTokens();
  }

  async logout(): Promise<void> {
    await wait(200);
  }
}

export class MockGoogleIdentity implements GoogleIdentity {
  async getIdToken(): Promise<string> {
    await wait(300);
    return 'mock-google-id-token';
  }
}
