import { hasTranslation, translate } from '../i18n/translate';
import type { TranslationKey } from '../i18n/translations/fr';
import { AppError } from './app-error';

const statusFallbacks: Record<number, TranslationKey> = {
  400: 'error.status.400',
  401: 'error.status.401',
  403: 'error.status.403',
  404: 'error.status.404',
  409: 'error.status.409',
  413: 'error.status.413',
  415: 'error.status.415',
  422: 'error.status.422',
  429: 'error.status.429',
  502: 'error.status.503',
  503: 'error.status.503',
  504: 'error.status.503',
};

/**
 * Texte affiché pour une erreur, dans la langue courante (22.3).
 * Le client se base uniquement sur le code ; pour un code inconnu, un message générique selon le statut HTTP.
 */
export const messageFromError = (error: unknown): string => {
  if (!(error instanceof AppError)) return translate('error.generic');

  const key = `error.code.${error.code}`;
  if (hasTranslation(key)) {
    return translate(key, {
      remainingAttempts: error.extra.remainingAttempts ?? '',
      retryAfterMinutes: Math.ceil((error.extra.retryAfterSeconds ?? 900) / 60),
    });
  }
  const fallback = statusFallbacks[error.status];
  if (fallback) return translate(fallback);
  return translate(error.status >= 500 ? 'error.status.500' : 'error.generic');
};
