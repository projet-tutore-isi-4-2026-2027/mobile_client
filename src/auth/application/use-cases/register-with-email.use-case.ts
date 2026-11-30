import { AppError } from '../../../core/errors/app-error';
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, normalizeEmail } from '../credentials';
import { AuthApi, CodeDelivery } from '../ports/auth-api.port';

export type Registration = {
  email: string;
  delivery: CodeDelivery;
};

/**
 * Inscrit l'utilisateur par e-mail : le serveur envoie un code de confirmation.
 * Aucune session n'est ouverte à ce stade (voir VerifyEmailUseCase).
 */
export class RegisterWithEmailUseCase {
  constructor(private authApi: AuthApi) {}

  async execute(rawEmail: string, password: string): Promise<Registration> {
    const email = normalizeEmail(rawEmail);
    if (!email) throw new AppError('INVALID_EMAIL');
    if (password.length < MIN_PASSWORD_LENGTH) throw new AppError('PASSWORD_TOO_SHORT');
    if (password.length > MAX_PASSWORD_LENGTH) throw new AppError('PASSWORD_TOO_LONG');
    const delivery = await this.authApi.registerWithEmail(email, password);
    return { email, delivery };
  }
}
