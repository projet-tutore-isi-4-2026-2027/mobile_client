export type Tokens = {
  accessToken: string;
  refreshToken: string;
};

export type CodeDelivery = {
  expiresInSeconds: number;
  resendAvailableInSeconds: number;
};

/**
 * Ce dont le contexte auth a besoin du service Identité et accès.
 * L'implémentation (HTTP ou mock) est choisie dans auth.module.ts.
 */
export interface AuthApi {
  registerWithEmail(email: string, password: string): Promise<CodeDelivery>;
  requestEmailCode(email: string): Promise<CodeDelivery>;
  verifyEmail(email: string, code: string): Promise<Tokens>;
  loginWithEmail(email: string, password: string): Promise<Tokens>;
  loginWithGoogle(idToken: string): Promise<Tokens>;
  refreshTokens(refreshToken: string): Promise<Tokens>;
  logout(): Promise<void>;
}
