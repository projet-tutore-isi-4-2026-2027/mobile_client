import { AuthApi } from '../ports/auth-api.port';
import { TokenStore } from '../ports/token-store.port';

/** Ferme la session côté serveur si possible, puis efface toujours les jetons du téléphone. */
export class LogoutUseCase {
  constructor(
    private authApi: AuthApi,
    private tokenStore: TokenStore,
  ) {}

  async execute(): Promise<void> {
    try {
      if (await this.tokenStore.read()) await this.authApi.logout();
    } catch {
    } finally {
      await this.tokenStore.clear();
    }
  }
}
