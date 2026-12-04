import type { PickedPhoto } from './account-api.port';

/** Choix d'une photo dans la galerie du téléphone ; null si l'utilisateur annule. */
export interface PhotoPicker {
  pick(): Promise<PickedPhoto | null>;
}
