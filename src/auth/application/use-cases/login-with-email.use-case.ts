import { AppError } from '@/core/errors/app-error';
import { normalizeEmail } from '../credential-rules';
import type { AuthApi } from '../ports/auth-api.port';
import type { TokenStore } from '../ports/token-store.port';
import { openSession, SignInResult } from './open-session';

/** Connecte un conducteur avec e-mail et mot de passe et enregistre les jetons. */
export class LoginWithEmailUseCase {
  constructor(
    private readonly authApi: AuthApi,
    private readonly tokenStore: TokenStore,
  ) {}

  async execute(rawEmail: string, password: string): Promise<SignInResult> {
    const email = normalizeEmail(rawEmail);
    if (!email) throw new AppError('INVALID_EMAIL');
    if (!password) throw new AppError('PASSWORD_REQUIRED');
    return openSession(this.tokenStore, await this.authApi.loginWithEmail(email, password));
  }
}
