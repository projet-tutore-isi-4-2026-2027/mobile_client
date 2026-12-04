import type { AuthApi } from '../ports/auth-api.port';
import type { GoogleIdentity } from '../ports/google-identity.port';
import type { TokenStore } from '../ports/token-store.port';

/** Ferme la session côté serveur si possible, puis efface toujours les jetons du téléphone. */
export class LogoutUseCase {
  constructor(
    private readonly authApi: AuthApi,
    private readonly tokenStore: TokenStore,
    private readonly googleIdentity: GoogleIdentity,
  ) {}

  async execute(): Promise<void> {
    try {
      if (await this.tokenStore.read()) await this.authApi.logout();
    } catch {
      // Hors ligne ou session déjà fermée : la déconnexion locale suffit
    } finally {
      await this.tokenStore.clear();
      await this.googleIdentity.signOut().catch(() => undefined);
    }
  }
}
