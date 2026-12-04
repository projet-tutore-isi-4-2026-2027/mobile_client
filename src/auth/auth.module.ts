import { env } from '@/core/config/env';
import { configureAuthHooks } from '@/core/http/http-client';
import type { AuthApi } from './application/ports/auth-api.port';
import type { GoogleIdentity } from './application/ports/google-identity.port';
import type { TokenStore } from './application/ports/token-store.port';
import { ChangePasswordUseCase } from './application/use-cases/change-password.use-case';
import { LoginWithEmailUseCase } from './application/use-cases/login-with-email.use-case';
import { LoginWithGoogleUseCase } from './application/use-cases/login-with-google.use-case';
import { LoginWithPhoneUseCase } from './application/use-cases/login-with-phone.use-case';
import { LogoutUseCase } from './application/use-cases/logout.use-case';
import { RefreshTokensUseCase } from './application/use-cases/refresh-tokens.use-case';
import { RegisterWithEmailUseCase } from './application/use-cases/register-with-email.use-case';
import { RequestEmailCodeUseCase } from './application/use-cases/request-email-code.use-case';
import { RequestPasswordResetUseCase } from './application/use-cases/request-password-reset.use-case';
import { RequestPhoneCodeUseCase } from './application/use-cases/request-phone-code.use-case';
import { RestoreSessionUseCase } from './application/use-cases/restore-session.use-case';
import { VerifyEmailUseCase } from './application/use-cases/verify-email.use-case';
import { HttpAuthApi } from './infrastructure/api/http-auth-api';
import { MockAuthApi } from './infrastructure/api/mock-auth-api';
import { MockGoogleIdentity } from './infrastructure/google/mock-google-identity';
import { UnavailableGoogleIdentity } from './infrastructure/google/unavailable-google-identity';
import { SecureTokenStore } from './infrastructure/storage/secure-token-store';
import { useAuthStore } from './presentation/state/auth.store';

/** Assemblage du contexte auth : chaque port relié à son adaptateur (architecture 22.4). */

const createGoogleIdentity = (): GoogleIdentity => {
  if (env.useMock) return new MockGoogleIdentity();
  try {
    // Module natif absent d'Expo Go : chargé seulement s'il est dans le build
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const googleModule = require('./infrastructure/google/google-signin-identity');
    const { GoogleSigninIdentity } =
      googleModule as typeof import('./infrastructure/google/google-signin-identity');
    return new GoogleSigninIdentity();
  } catch {
    return new UnavailableGoogleIdentity();
  }
};

const authApi: AuthApi = env.useMock ? new MockAuthApi() : new HttpAuthApi();
const tokenStore: TokenStore = new SecureTokenStore();
const googleIdentity = createGoogleIdentity();

export const requestPhoneCode = new RequestPhoneCodeUseCase(authApi);
export const loginWithPhone = new LoginWithPhoneUseCase(authApi, tokenStore);
export const registerWithEmail = new RegisterWithEmailUseCase(authApi);
export const requestEmailCode = new RequestEmailCodeUseCase(authApi);
export const verifyEmail = new VerifyEmailUseCase(authApi, tokenStore);
export const loginWithEmail = new LoginWithEmailUseCase(authApi, tokenStore);
export const loginWithGoogle = new LoginWithGoogleUseCase(authApi, tokenStore, googleIdentity);
export const restoreSession = new RestoreSessionUseCase(tokenStore);
export const logout = new LogoutUseCase(authApi, tokenStore, googleIdentity);
export const requestPasswordReset = new RequestPasswordResetUseCase(authApi);
export const changePassword = new ChangePasswordUseCase(authApi);

const refreshTokens = new RefreshTokensUseCase(authApi, tokenStore, () =>
  useAuthStore.getState().setStatus('signedOut'),
);

configureAuthHooks({
  getAccessToken: async () => (await tokenStore.read())?.accessToken ?? null,
  refreshTokens: () => refreshTokens.execute(),
});
