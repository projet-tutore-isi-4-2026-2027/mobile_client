import type {
  Account,
  AccountApi,
  PhotoSource,
  PickedPhoto,
  ProfileChanges,
} from '../../application/ports/account-api.port';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Service Comptes simulé (EXPO_PUBLIC_USE_MOCK=true), gardé en mémoire. */
export class MockAccountApi implements AccountApi {
  private account: Account = {
    id: '0193a7b9-1f2e-7a4b-8c9d-0e1f2a3b4c5d',
    firstName: null,
    lastName: null,
    locale: 'fr',
    photoUrl: null,
    profileCompleted: false,
    status: 'ACTIVE',
    version: 0,
  };

  private localPhotoUri: string | null = null;

  async getMyAccount(): Promise<Account> {
    await wait(300);
    return this.account;
  }

  async updateMyAccount(changes: ProfileChanges): Promise<Account> {
    await wait(400);
    const next = { ...this.account, ...changes, version: this.account.version + 1 };
    this.account = { ...next, profileCompleted: !!next.firstName && !!next.lastName };
    return this.account;
  }

  async uploadMyPhoto(photo: PickedPhoto): Promise<Account> {
    await wait(600);
    this.localPhotoUri = photo.uri;
    this.account = { ...this.account, photoUrl: photo.uri, version: this.account.version + 1 };
    return this.account;
  }

  async deleteMyPhoto(): Promise<Account> {
    await wait(300);
    this.localPhotoUri = null;
    this.account = { ...this.account, photoUrl: null, version: this.account.version + 1 };
    return this.account;
  }

  async photoSource(photoUrl: string): Promise<PhotoSource> {
    return { uri: this.localPhotoUri ?? photoUrl, headers: {} };
  }
}
