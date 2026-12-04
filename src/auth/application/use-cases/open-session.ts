import type { AuthSession } from '../ports/auth-api.port';
import type { TokenStore } from '../ports/token-store.port';

/** Résultat d'une connexion, transmis à la présentation. */
export type SignInResult = {
  newUser: boolean;
};

/** Enregistre les jetons d'une session qui vient d'être ouverte. */
export const openSession = async (
  tokenStore: TokenStore,
  session: AuthSession,
): Promise<SignInResult> => {
  await tokenStore.save(session.tokens);
  return { newUser: session.newUser };
};
