import type { Account, AccountApi } from '../ports/account-api.port';

export class DeleteMyPhotoUseCase {
  constructor(private readonly accountApi: AccountApi) {}

  execute(): Promise<Account> {
    return this.accountApi.deleteMyPhoto();
  }
}
