import type { AccountApi, PhotoSource } from '../ports/account-api.port';

/** Adresse et en-têtes pour afficher une photo de profil. */
export class GetPhotoSourceUseCase {
  constructor(private readonly accountApi: AccountApi) {}

  execute(photoUrl: string): Promise<PhotoSource> {
    return this.accountApi.photoSource(photoUrl);
  }
}
