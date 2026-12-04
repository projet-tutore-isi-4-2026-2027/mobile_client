import type { Account, AccountApi } from '../ports/account-api.port';

/** Lit le profil du conducteur connecté (le service le crée au premier appel). */
export class GetMyAccountUseCase {
  constructor(private readonly accountApi: AccountApi) {}

  execute(): Promise<Account> {
    return this.accountApi.getMyAccount();
  }
}
