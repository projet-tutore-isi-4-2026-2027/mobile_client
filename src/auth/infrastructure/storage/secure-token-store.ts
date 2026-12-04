import * as SecureStore from 'expo-secure-store';
import type { Tokens } from '../../application/ports/auth-api.port';
import type { TokenStore } from '../../application/ports/token-store.port';

const ACCESS_KEY = 'lightway.accessToken';
const REFRESH_KEY = 'lightway.refreshToken';

/** Jetons dans le stockage chiffré du téléphone (expo-secure-store). */
export class SecureTokenStore implements TokenStore {
  async read(): Promise<Tokens | null> {
    const [accessToken, refreshToken] = await Promise.all([
      SecureStore.getItemAsync(ACCESS_KEY),
      SecureStore.getItemAsync(REFRESH_KEY),
    ]);
    if (!accessToken || !refreshToken) return null;
    return { accessToken, refreshToken };
  }

  async save(tokens: Tokens): Promise<void> {
    await SecureStore.setItemAsync(ACCESS_KEY, tokens.accessToken);
    await SecureStore.setItemAsync(REFRESH_KEY, tokens.refreshToken);
  }

  async clear(): Promise<void> {
    await SecureStore.deleteItemAsync(ACCESS_KEY);
    await SecureStore.deleteItemAsync(REFRESH_KEY);
  }
}
