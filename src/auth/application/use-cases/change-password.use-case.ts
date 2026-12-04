import { AppError } from '@/core/errors/app-error';
import { passwordProblem } from '../credential-rules';
import type { AuthApi } from '../ports/auth-api.port';

/** Change le mot de passe du compte connecté (moyen de connexion e-mail). */
export class ChangePasswordUseCase {
  constructor(private readonly authApi: AuthApi) {}

  async execute(currentPassword: string, newPassword: string, confirmation: string): Promise<void> {
    if (!currentPassword) throw new AppError('PASSWORD_REQUIRED');
    const problem = passwordProblem(newPassword);
    if (problem) throw new AppError(problem);
    if (newPassword !== confirmation) throw new AppError('PASSWORD_MISMATCH');
    await this.authApi.changePassword(currentPassword, newPassword);
  }
}
