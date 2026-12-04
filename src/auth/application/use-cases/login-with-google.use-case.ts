import type { AuthApi } from '../ports/auth-api.port';
import type { GoogleIdentity } from '../ports/google-identity.port';
import type { TokenStore } from '../ports/token-store.port';
import { openSession, SignInResult } from './open-session';

/** Connexion ou inscription avec Google : le serveur vérifie le jeton Google puis ouvre la session. */
export class LoginWithGoogleUseCase {
  constructor(
    private readonly authApi: AuthApi,
    private readonly tokenStore: TokenStore,
    private readonly googleIdentity: GoogleIdentity,
  ) {}

  async execute(): Promise<SignInResult> {
    const idToken = await this.googleIdentity.getIdToken();
    return openSession(this.tokenStore, await this.authApi.loginWithGoogle(idToken));
  }
}
