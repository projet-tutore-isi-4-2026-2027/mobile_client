/**
 * Règles de format vérifiées sur le téléphone avant l'appel, pour un message immédiat.
 * Le serveur reste la référence (spécification de l'authentification 5.7).
 */
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_BYTES = 72;
export const CODE_LENGTH = 6;

/** Espaces retirés, minuscules ; null si l'adresse n'a pas une partie locale et un domaine avec un point. */
export const normalizeEmail = (input: string): string | null => {
  const email = input.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : null;
};

/**
 * Numéro au format E.164. Un numéro camerounais saisi sans indicatif (690123456)
 * ou avec 00237 devient +237690123456 ; null si le résultat n'est pas valide.
 */
export const normalizePhoneNumber = (input: string): string | null => {
  let phone = input.replace(/[\s.\-()]/g, '');
  if (phone.startsWith('00')) phone = `+${phone.slice(2)}`;
  if (/^6\d{8}$/.test(phone)) phone = `+237${phone}`;
  if (/^237\d{9}$/.test(phone)) phone = `+${phone}`;
  return /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;
};

/** Nombre d'octets UTF-8 d'un texte (le serveur limite le mot de passe à 72 octets). */
const utf8Bytes = (text: string) => encodeURIComponent(text).replace(/%[0-9A-F]{2}/gi, 'x').length;

export type PasswordProblem = 'PASSWORD_TOO_SHORT' | 'PASSWORD_TOO_LONG';

export const passwordProblem = (password: string): PasswordProblem | null => {
  if (password.length < MIN_PASSWORD_LENGTH) return 'PASSWORD_TOO_SHORT';
  if (utf8Bytes(password) > MAX_PASSWORD_BYTES) return 'PASSWORD_TOO_LONG';
  return null;
};

export const isVerificationCode = (code: string) => new RegExp(`^\\d{${CODE_LENGTH}}$`).test(code);
