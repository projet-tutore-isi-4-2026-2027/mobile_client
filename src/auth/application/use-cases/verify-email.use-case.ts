import { AppError } from '@/core/errors/app-error';
import { isVerificationCode } from '../credential-rules';
import type { AuthApi } from '../ports/auth-api.port';
import type { TokenStore } from '../ports/token-store.port';
import { openSession, SignInResult } from './open-session';

/** Confirme l'e-mail avec le code à 6 chiffres, ouvre la première session et enregistre les jetons. */
export class VerifyEmailUseCase {
  constructor(
    private readonly authApi: AuthApi,
    private readonly tokenStore: TokenStore,
  ) {}

  async execute(email: string, code: string): Promise<SignInResult> {
    if (!isVerificationCode(code)) throw new AppError('INVALID_CODE_FORMAT');
    return openSession(this.tokenStore, await this.authApi.verifyEmail(email, code));
  }
}
