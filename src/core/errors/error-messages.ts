import { AppError } from './app-error';

const messagesByCode: Record<string, string> = {
  INVALID_EMAIL: 'Entrez une adresse e-mail valide.',
  PASSWORD_TOO_SHORT: 'Le mot de passe doit contenir au moins 8 caractères.',
  PASSWORD_TOO_LONG: 'Le mot de passe ne doit pas dépasser 128 caractères.',
  PASSWORD_REQUIRED: 'Entrez votre mot de passe.',
  INVALID_CODE_FORMAT: 'Le code contient 6 chiffres.',
  VALIDATION_FAILED: 'Les informations saisies sont invalides.',
  AUTH_INVALID_CREDENTIALS: 'E-mail ou mot de passe incorrect.',
  AUTH_ACCOUNT_SUSPENDED: 'Ce compte est suspendu.',
  AUTH_INVALID_CODE: 'Code incorrect ou expiré.',
  AUTH_CODE_ATTEMPTS_EXCEEDED: 'Trop d’essais. Demandez un nouveau code.',
  AUTH_INVALID_GOOGLE_TOKEN: 'Connexion Google refusée. Réessayez.',
  IDENTITY_EMAIL_ALREADY_USED: 'Cette adresse e-mail est déjà utilisée. Connectez-vous avec votre e-mail.',
  GOOGLE_CANCELLED: 'Connexion Google annulée.',
  GOOGLE_FAILED: 'Impossible de se connecter avec Google. Réessayez.',
  GOOGLE_UNAVAILABLE: 'Google n’est pas disponible sur cette version de l’application.',
  NETWORK_ERROR: 'Serveur injoignable. Vérifiez votre connexion.',
};

const messagesByStatus: Record<number, string> = {
  429: 'Trop de demandes. Réessayez dans quelques minutes.',
  503: 'Service momentanément indisponible.',
  500: 'Une erreur est survenue. Réessayez.',
};

const genericMessage = 'Une erreur est survenue. Réessayez.';

const waitText = (seconds: number) =>
  seconds < 90 ? `${seconds} secondes` : `${Math.ceil(seconds / 60)} minutes`;

export const messageFromError = (error: unknown): string => {
  if (!(error instanceof AppError)) return genericMessage;

  if (error.code === 'AUTH_INVALID_CODE' && error.extra.remainingAttempts !== undefined) {
    return `Code incorrect ou expiré. Essais restants : ${error.extra.remainingAttempts}.`;
  }
  if (error.status === 429 && error.extra.retryAfterSeconds) {
    return `Trop de tentatives. Réessayez dans ${waitText(error.extra.retryAfterSeconds)}.`;
  }
  return messagesByCode[error.code] ?? messagesByStatus[error.status] ?? genericMessage;
};
