import type { Language } from '@/core/i18n';

export type Tokens = {
  accessToken: string;
  refreshToken: string;
};

export type UserRole = 'DRIVER' | 'ADMIN';

/** Réponse de toute route qui ouvre ou rafraîchit une session (AuthTokensResponse). */
export type AuthSession = {
  tokens: Tokens;
  userId: string;
  role: UserRole;
  /** true quand la requête vient de créer l'utilisateur : le téléphone propose de compléter le profil. */
  newUser: boolean;
};

export type CodeDelivery = {
  /** Durée de validité du code envoyé. */
  expirationDelaySeconds: number;
};

/**
 * Ce dont le contexte auth a besoin du service Identité et accès, via la passerelle.
 * L'adaptateur (HTTP ou factice) est choisi dans auth.module.ts.
 */
export interface AuthApi {
  requestPhoneCode(phoneNumber: string, locale: Language): Promise<CodeDelivery>;
  loginWithPhone(phoneNumber: string, code: string): Promise<AuthSession>;
  registerWithEmail(email: string, password: string, locale: Language): Promise<CodeDelivery>;
  requestEmailCode(email: string, locale: Language): Promise<CodeDelivery>;
  verifyEmail(email: string, code: string): Promise<AuthSession>;
  loginWithEmail(email: string, password: string): Promise<AuthSession>;
  loginWithGoogle(idToken: string): Promise<AuthSession>;
  refreshTokens(refreshToken: string): Promise<AuthSession>;
  logout(): Promise<void>;
  requestPasswordReset(email: string, locale: Language): Promise<void>;
  changePassword(currentPassword: string, newPassword: string): Promise<void>;
}
