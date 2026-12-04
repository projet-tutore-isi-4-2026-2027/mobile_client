import { AppError } from '@/core/errors/app-error';
import type { Language } from '@/core/i18n';
import { normalizePhoneNumber } from '../credential-rules';
import type { AuthApi, CodeDelivery } from '../ports/auth-api.port';

export type PhoneCodeRequest = {
  phoneNumber: string;
  delivery: CodeDelivery;
};

/** Demande un code SMS, pour l'inscription comme pour la connexion. */
export class RequestPhoneCodeUseCase {
  constructor(private readonly authApi: AuthApi) {}

  async execute(rawPhoneNumber: string, locale: Language): Promise<PhoneCodeRequest> {
    const phoneNumber = normalizePhoneNumber(rawPhoneNumber);
    if (!phoneNumber) throw new AppError('INVALID_PHONE_NUMBER');
    const delivery = await this.authApi.requestPhoneCode(phoneNumber, locale);
    return { phoneNumber, delivery };
  }
}
