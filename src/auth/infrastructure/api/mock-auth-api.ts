import { AppError } from '@/core/errors/app-error';
import type { AuthApi, AuthSession, CodeDelivery } from '../../application/ports/auth-api.port';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const delivery: CodeDelivery = { expirationDelaySeconds: 300 };

const fakeSession = (newUser = false): AuthSession => ({
  tokens: { accessToken: `access-${Date.now()}`, refreshToken: `refresh-${Date.now()}` },
  userId: '0193a7b9-1f2e-7a4b-8c9d-0e1f2a3b4c5d',
  role: 'DRIVER',
  newUser,
});

/**
 * Identité et accès simulé (EXPO_PUBLIC_USE_MOCK=true). Code valable : 123456,
 * mot de passe valable : password123, used@test.com déjà pris, unverified@test.com non confirmé.
 */
export class MockAuthApi implements AuthApi {
  async requestPhoneCode(): Promise<CodeDelivery> {
    await wait(300);
    return delivery;
  }

  async loginWithPhone(_phoneNumber: string, code: string): Promise<AuthSession> {
    await wait(500);
    if (code !== '123456') throw new AppError('AUTH_INVALID_OR_EXPIRED_CODE', 422);
    return fakeSession(true);
  }

  async registerWithEmail(email: string): Promise<CodeDelivery> {
    await wait(500);
    if (email === 'used@test.com') throw new AppError('AUTH_EMAIL_ALREADY_USED', 409);
    return delivery;
  }

  async requestEmailCode(): Promise<CodeDelivery> {
    await wait(300);
    return delivery;
  }

  async verifyEmail(_email: string, code: string): Promise<AuthSession> {
    await wait(500);
    if (code !== '123456') throw new AppError('AUTH_INVALID_OR_EXPIRED_CODE', 422);
    return fakeSession(true);
  }

  async loginWithEmail(email: string, password: string): Promise<AuthSession> {
    await wait(500);
    if (email === 'unverified@test.com') throw new AppError('AUTH_EMAIL_NOT_VERIFIED', 403);
    if (password !== 'password123') throw new AppError('AUTH_INVALID_CREDENTIALS', 401);
    return fakeSession();
  }

  async loginWithGoogle(): Promise<AuthSession> {
    await wait(300);
    return fakeSession();
  }

  async refreshTokens(): Promise<AuthSession> {
    await wait(300);
    return fakeSession();
  }

  async logout(): Promise<void> {
    await wait(200);
  }

  async requestPasswordReset(): Promise<void> {
    await wait(300);
  }

  async changePassword(currentPassword: string): Promise<void> {
    await wait(400);
    if (currentPassword !== 'password123') throw new AppError('AUTH_CURRENT_PASSWORD_INVALID', 422);
  }
}
