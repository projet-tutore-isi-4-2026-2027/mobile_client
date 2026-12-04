import type { Language } from '@/core/i18n';

export type AccountStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING_DELETION' | 'DELETED';

/** Profil du conducteur connecté (service Comptes). */
export type Account = {
  id: string;
  firstName: string | null;
  lastName: string | null;
  locale: Language;
  /** Chemin de la photo sous la passerelle (/api/v1/accounts/{id}/photo?v=...), null sans photo. */
  photoUrl: string | null;
  profileCompleted: boolean;
  status: AccountStatus;
  /** Version de l'agrégat, renvoyée dans If-Match pour une modification (verrouillage optimiste). */
  version: number;
};

export type ProfileChanges = {
  firstName?: string;
  lastName?: string;
  locale?: Language;
};

/** Image choisie sur le téléphone, prête à être envoyée. */
export type PickedPhoto = {
  uri: string;
  fileName: string;
  mimeType: string;
};

/** Source d'image avec l'en-tête d'authentification (la passerelle exige le jeton pour la photo). */
export type PhotoSource = {
  uri: string;
  headers: Record<string, string>;
};

export interface AccountApi {
  getMyAccount(): Promise<Account>;
  updateMyAccount(changes: ProfileChanges, expectedVersion: number): Promise<Account>;
  uploadMyPhoto(photo: PickedPhoto): Promise<Account>;
  deleteMyPhoto(): Promise<Account>;
  photoSource(photoUrl: string): Promise<PhotoSource>;
}
