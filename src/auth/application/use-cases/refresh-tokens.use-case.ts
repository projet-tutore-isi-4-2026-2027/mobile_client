import { AppError } from '@/core/errors/app-error';
import type { AuthApi } from '../ports/auth-api.port';
import type { TokenStore } from '../ports/token-store.port';

/**
 * Remplace les jetons par une nouvelle paire et renvoie le nouveau jeton d'accès.
 * Refus du serveur (400, 401 ou 403) : session perdue, jetons effacés, déconnexion locale.
 * Réseau absent ou 5xx : jetons conservés, les fonctions hors ligne continuent (22.5).
 */
export class RefreshTokensUseCase {
  constructor(
    private readonly authApi: AuthApi,
    private readonly tokenStore: TokenStore,
    private readonly onSessionLost: () => void,
  ) {}

  async execute(): Promise<string | null> {
    const current = await this.tokenStore.read();
    if (!current) return null;

    try {
      const session = await this.authApi.refreshTokens(current.refreshToken);
      await this.tokenStore.save(session.tokens);
      return session.tokens.accessToken;
    } catch (error) {
      const rejected = error instanceof AppError && [400, 401, 403].includes(error.status);
      if (rejected) {
        await this.tokenStore.clear();
        this.onSessionLost();
      }
      return null;
    }
  }
}
