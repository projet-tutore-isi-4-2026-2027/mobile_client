import { AppError } from '@/core/errors/app-error';
import type { Language } from '@/core/i18n';
import { normalizeEmail } from '../credential-rules';
import type { AuthApi } from '../ports/auth-api.port';

/**
 * Demande le lien de réinitialisation du mot de passe, envoyé par e-mail.
 * Le serveur répond toujours 202 (adresse inconnue ou plafond atteint compris) : rien n'est révélé.
 */
export class RequestPasswordResetUseCase {
  constructor(private readonly authApi: AuthApi) {}

  async execute(rawEmail: string, locale: Language): Promise<string> {
    const email = normalizeEmail(rawEmail);
    if (!email) throw new AppError('INVALID_EMAIL');
    await this.authApi.requestPasswordReset(email, locale);
    return email;
  }
}
