import { AppError } from '../../../core/errors/app-error';
import { normalizeEmail } from '../credentials';
import { AuthApi } from '../ports/auth-api.port';
import { TokenStore } from '../ports/token-store.port';

/** Connecte un conducteur avec e-mail et mot de passe et enregistre les jetons. */
export class LoginWithEmailUseCase {
  constructor(
    private authApi: AuthApi,
    private tokenStore: TokenStore,
  ) {}

  async execute(rawEmail: string, password: string): Promise<void> {
    const email = normalizeEmail(rawEmail);
    if (!email) throw new AppError('INVALID_EMAIL');
    if (!password) throw new AppError('PASSWORD_REQUIRED');
    const tokens = await this.authApi.loginWithEmail(email, password);
    await this.tokenStore.save(tokens);
  }
}
