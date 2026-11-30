import { AppError } from '../../../core/errors/app-error';
import { AuthApi } from '../ports/auth-api.port';
import { TokenStore } from '../ports/token-store.port';

/**
 * Remplace les jetons par une nouvelle paire et renvoie le nouveau jeton d'accès.
 * Refus du serveur (400, 401 ou 403) : session perdue, jetons effacés. Réseau ou 5xx : jetons conservés.
 */
export class RefreshTokensUseCase {
  constructor(
    private authApi: AuthApi,
    private tokenStore: TokenStore,
    private onSessionExpired: () => void,
  ) {}

  async execute(): Promise<string | null> {
    const current = await this.tokenStore.read();
    if (!current) return null;

    try {
      const tokens = await this.authApi.refreshTokens(current.refreshToken);
      await this.tokenStore.save(tokens);
      return tokens.accessToken;
    } catch (error) {
      const rejected = error instanceof AppError && [400, 401, 403].includes(error.status);
      if (rejected) {
        await this.tokenStore.clear();
        this.onSessionExpired();
      }
      return null;
    }
  }
}
