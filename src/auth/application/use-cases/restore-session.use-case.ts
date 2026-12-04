import type { TokenStore } from '../ports/token-store.port';

/** Au démarrage : la session existe si des jetons sont stockés. Aucun appel réseau (22.5). */
export class RestoreSessionUseCase {
  constructor(private readonly tokenStore: TokenStore) {}

  async execute(): Promise<boolean> {
    return (await this.tokenStore.read()) !== null;
  }
}
