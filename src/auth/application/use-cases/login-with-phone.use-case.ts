import { AppError } from '@/core/errors/app-error';
import { isVerificationCode } from '../credential-rules';
import type { AuthApi } from '../ports/auth-api.port';
import type { TokenStore } from '../ports/token-store.port';
import { openSession, SignInResult } from './open-session';

/** Vérifie le code SMS : connecte le conducteur, ou l'inscrit si le numéro est inconnu. */
export class LoginWithPhoneUseCase {
  constructor(
    private readonly authApi: AuthApi,
    private readonly tokenStore: TokenStore,
  ) {}

  async execute(phoneNumber: string, code: string): Promise<SignInResult> {
    if (!isVerificationCode(code)) throw new AppError('INVALID_CODE_FORMAT');
    return openSession(this.tokenStore, await this.authApi.loginWithPhone(phoneNumber, code));
  }
}
