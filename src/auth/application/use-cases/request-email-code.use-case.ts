import { AppError } from '@/core/errors/app-error';
import type { Language } from '@/core/i18n';
import { normalizeEmail } from '../credential-rules';
import type { AuthApi, CodeDelivery } from '../ports/auth-api.port';

/** Demande l'envoi (ou le renvoi) du code de confirmation de l'e-mail. */
export class RequestEmailCodeUseCase {
  constructor(private readonly authApi: AuthApi) {}

  async execute(rawEmail: string, locale: Language): Promise<CodeDelivery> {
    const email = normalizeEmail(rawEmail);
    if (!email) throw new AppError('INVALID_EMAIL');
    return this.authApi.requestEmailCode(email, locale);
  }
}
