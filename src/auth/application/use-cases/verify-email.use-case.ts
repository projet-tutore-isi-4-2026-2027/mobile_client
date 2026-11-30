import { AppError } from '../../../core/errors/app-error';
import { AuthApi } from '../ports/auth-api.port';
import { TokenStore } from '../ports/token-store.port';

/** Confirme l'e-mail avec le code à 6 chiffres, ouvre la première session et enregistre les jetons. */
export class VerifyEmailUseCase {
  constructor(
    private authApi: AuthApi,
    private tokenStore: TokenStore,
  ) {}

  async execute(email: string, code: string): Promise<void> {
    if (!/^\d{6}$/.test(code)) throw new AppError('INVALID_CODE_FORMAT');
    const tokens = await this.authApi.verifyEmail(email, code);
    await this.tokenStore.save(tokens);
  }
}
