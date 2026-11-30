import { TokenStore } from '../ports/token-store.port';

/** Au démarrage : la session existe si un jeton de rafraîchissement est stocké. Aucun appel réseau. */
export class RestoreSessionUseCase {
  constructor(private tokenStore: TokenStore) {}

  async execute(): Promise<boolean> {
    return (await this.tokenStore.read()) !== null;
  }
}
