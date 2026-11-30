import { Tokens } from './auth-api.port';

/** Stockage sécurisé des jetons sur le téléphone. */
export interface TokenStore {
  read(): Promise<Tokens | null>;
  save(tokens: Tokens): Promise<void>;
  clear(): Promise<void>;
}
