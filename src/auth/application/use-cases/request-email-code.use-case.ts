import { AppError } from '../../../core/errors/app-error';
import { normalizeEmail } from '../credentials';
import { AuthApi, CodeDelivery } from '../ports/auth-api.port';

/** Demande l'envoi (ou le renvoi) du code de confirmation de l'e-mail. */
export class RequestEmailCodeUseCase {
  constructor(private authApi: AuthApi) {}

  async execute(rawEmail: string): Promise<CodeDelivery> {
    const email = normalizeEmail(rawEmail);
    if (!email) throw new AppError('INVALID_EMAIL');
    return this.authApi.requestEmailCode(email);
  }
}
