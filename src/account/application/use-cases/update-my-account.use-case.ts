import { AppError } from '@/core/errors/app-error';
import type { Language } from '@/core/i18n';
import type { Account, AccountApi, ProfileChanges } from '../ports/account-api.port';
import { normalizeName } from '../profile-rules';

export type ProfileForm = {
  firstName: string;
  lastName: string;
  locale: Language;
};

/** Modifie le prénom, le nom et la langue préférée, avec la version lue (If-Match). */
export class UpdateMyAccountUseCase {
  constructor(private readonly accountApi: AccountApi) {}

  async execute(current: Account, form: ProfileForm): Promise<Account> {
    const firstName = normalizeName(form.firstName);
    if (!firstName) throw new AppError('INVALID_FIRST_NAME');
    const lastName = normalizeName(form.lastName);
    if (!lastName) throw new AppError('INVALID_LAST_NAME');

    const changes: ProfileChanges = {};
    if (firstName !== current.firstName) changes.firstName = firstName;
    if (lastName !== current.lastName) changes.lastName = lastName;
    if (form.locale !== current.locale) changes.locale = form.locale;
    if (Object.keys(changes).length === 0) return current;

    return this.accountApi.updateMyAccount(changes, current.version);
  }
}
