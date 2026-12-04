import { absoluteUrl, authorizationHeaders, request, send } from '@/core/http/http-client';
import { isLanguage } from '@/core/i18n';
import type {
  Account,
  AccountApi,
  AccountStatus,
  PhotoSource,
  PickedPhoto,
  ProfileChanges,
} from '../../application/ports/account-api.port';

/** AccountResponse du service Comptes. */
type AccountResponse = {
  id: string;
  firstName: string | null;
  lastName: string | null;
  locale: string;
  photoUrl: string | null;
  profileCompleted: boolean;
  role: string;
  status: AccountStatus;
  version: number;
};

const toAccount = (response: AccountResponse): Account => ({
  id: response.id,
  firstName: response.firstName,
  lastName: response.lastName,
  locale: isLanguage(response.locale) ? response.locale : 'fr',
  photoUrl: response.photoUrl,
  profileCompleted: response.profileCompleted,
  status: response.status,
  version: response.version,
});

/** Routes du service Comptes, par la passerelle (/api/v1/accounts/**, jeton obligatoire). */
export class HttpAccountApi implements AccountApi {
  async getMyAccount(): Promise<Account> {
    return toAccount(await request<AccountResponse>('/accounts/me', { authenticated: true }));
  }

  async updateMyAccount(changes: ProfileChanges, expectedVersion: number): Promise<Account> {
    const response = await send<AccountResponse>('/accounts/me', {
      method: 'PATCH',
      body: changes,
      headers: { 'If-Match': `"${expectedVersion}"` },
      authenticated: true,
    });
    return toAccount(response.data);
  }

  async uploadMyPhoto(photo: PickedPhoto): Promise<Account> {
    const formData = new FormData();
    // Format attendu par React Native pour un fichier local
    formData.append('file', {
      uri: photo.uri,
      name: photo.fileName,
      type: photo.mimeType,
    } as unknown as Blob);
    return toAccount(
      await request<AccountResponse>('/accounts/me/photo', {
        method: 'PUT',
        formData,
        authenticated: true,
      }),
    );
  }

  async deleteMyPhoto(): Promise<Account> {
    return toAccount(
      await request<AccountResponse>('/accounts/me/photo', {
        method: 'DELETE',
        authenticated: true,
      }),
    );
  }

  async photoSource(photoUrl: string): Promise<PhotoSource> {
    return { uri: absoluteUrl(photoUrl), headers: await authorizationHeaders() };
  }
}
