import type { Account, AccountApi } from '../ports/account-api.port';
import type { PhotoPicker } from '../ports/photo-picker.port';

/** Choisit une photo dans la galerie puis l'envoie ; null si l'utilisateur annule. */
export class ChangeMyPhotoUseCase {
  constructor(
    private readonly accountApi: AccountApi,
    private readonly photoPicker: PhotoPicker,
  ) {}

  async execute(): Promise<Account | null> {
    const photo = await this.photoPicker.pick();
    if (!photo) return null;
    return this.accountApi.uploadMyPhoto(photo);
  }
}
