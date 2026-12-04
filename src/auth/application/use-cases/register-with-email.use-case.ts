import { AppError } from '@/core/errors/app-error';
import type { Language } from '@/core/i18n';
import { normalizeEmail, passwordProblem } from '../credential-rules';
import type { AuthApi, CodeDelivery } from '../ports/auth-api.port';

export type Registration = {
  email: string;
  delivery: CodeDelivery;
};

/**
 * Inscrit l'utilisateur par e-mail : le serveur envoie un code de confirmation.
 * Aucune session n'est ouverte à ce stade (voir VerifyEmailUseCase).
 */
export class RegisterWithEmailUseCase {
  constructor(private readonly authApi: AuthApi) {}

  async execute(rawEmail: string, password: string, locale: Language): Promise<Registration> {
    const email = normalizeEmail(rawEmail);
    if (!email) throw new AppError('INVALID_EMAIL');
    const problem = passwordProblem(password);
    if (problem) throw new AppError(problem);
    const delivery = await this.authApi.registerWithEmail(email, password, locale);
    return { email, delivery };
  }
}
