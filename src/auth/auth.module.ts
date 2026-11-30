import { configureAuthHooks } from "../core/http/http-client";
import { AuthApi } from "./application/ports/auth-api.port";
import { GoogleIdentity } from "./application/ports/google-identity.port";
import { LoginWithEmailUseCase } from "./application/use-cases/login-with-email.use-case";
import { LoginWithGoogleUseCase } from "./application/use-cases/login-with-google.use-case";
import { LogoutUseCase } from "./application/use-cases/logout.use-case";
import { RefreshTokensUseCase } from "./application/use-cases/refresh-tokens.use-case";
import { RegisterWithEmailUseCase } from "./application/use-cases/register-with-email.use-case";
import { RequestEmailCodeUseCase } from "./application/use-cases/request-email-code.use-case";
import { RestoreSessionUseCase } from "./application/use-cases/restore-session.use-case";
import { VerifyEmailUseCase } from "./application/use-cases/verify-email.use-case";
import { HttpAuthApi } from "./infrastructure/http-auth-api";
import {
  MockAuthApi,
  MockGoogleIdentity,
} from "./infrastructure/mock-auth-api";
import { SecureTokenStore } from "./infrastructure/secure-token-store";
import { UnavailableGoogleIdentity } from "./infrastructure/unavailable-google-identity";
import { useAuthStore } from "./presentation/auth.store";

const useMock = process.env.EXPO_PUBLIC_USE_MOCK === "true";

const createGoogleIdentity = (): GoogleIdentity => {
  if (useMock) return new MockGoogleIdentity();
  try {
    const {
      GoogleSigninIdentity,
    } = require("./infrastructure/google-signin-identity");
    return new GoogleSigninIdentity();
  } catch {
    return new UnavailableGoogleIdentity();
  }
};

const authApi: AuthApi = useMock ? new MockAuthApi() : new HttpAuthApi();
const tokenStore = new SecureTokenStore();
const googleIdentity = createGoogleIdentity();

export const registerWithEmail = new RegisterWithEmailUseCase(authApi);
export const requestEmailCode = new RequestEmailCodeUseCase(authApi);
export const verifyEmail = new VerifyEmailUseCase(authApi, tokenStore);
export const loginWithEmail = new LoginWithEmailUseCase(authApi, tokenStore);
export const loginWithGoogle = new LoginWithGoogleUseCase(
  authApi,
  tokenStore,
  googleIdentity,
);
export const restoreSession = new RestoreSessionUseCase(tokenStore);
export const logout = new LogoutUseCase(authApi, tokenStore);

const refreshTokens = new RefreshTokensUseCase(authApi, tokenStore, () =>
  useAuthStore.getState().setStatus("signedOut"),
);

configureAuthHooks({
  getAccessToken: async () => (await tokenStore.read())?.accessToken ?? null,
  refreshTokens: () => refreshTokens.execute(),
});
