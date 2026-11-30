import { AuthApi } from '../ports/auth-api.port';
import { GoogleIdentity } from '../ports/google-identity.port';
import { TokenStore } from '../ports/token-store.port';

/** Connexion ou inscription avec Google : le serveur vérifie le jeton Google puis ouvre la session. */
export class LoginWithGoogleUseCase {
  constructor(
    private authApi: AuthApi,
    private tokenStore: TokenStore,
    private googleIdentity: GoogleIdentity,
  ) {}

  async execute(): Promise<void> {
    const idToken = await this.googleIdentity.getIdToken();
    const tokens = await this.authApi.loginWithGoogle(idToken);
    await this.tokenStore.save(tokens);
  }
}
