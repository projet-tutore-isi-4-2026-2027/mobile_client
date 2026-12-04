import { env } from '@/core/config/env';
import type { AccountApi } from './application/ports/account-api.port';
import { ChangeMyPhotoUseCase } from './application/use-cases/change-my-photo.use-case';
import { DeleteMyPhotoUseCase } from './application/use-cases/delete-my-photo.use-case';
import { GetMyAccountUseCase } from './application/use-cases/get-my-account.use-case';
import { GetPhotoSourceUseCase } from './application/use-cases/get-photo-source.use-case';
import { UpdateMyAccountUseCase } from './application/use-cases/update-my-account.use-case';
import { HttpAccountApi } from './infrastructure/api/http-account-api';
import { MockAccountApi } from './infrastructure/api/mock-account-api';
import { ExpoPhotoPicker } from './infrastructure/media/expo-photo-picker';

/** Assemblage du contexte account (modèle allégé) : ports reliés à leurs adaptateurs. */

const accountApi: AccountApi = env.useMock ? new MockAccountApi() : new HttpAccountApi();
const photoPicker = new ExpoPhotoPicker();

export const getMyAccount = new GetMyAccountUseCase(accountApi);
export const updateMyAccount = new UpdateMyAccountUseCase(accountApi);
export const changeMyPhoto = new ChangeMyPhotoUseCase(accountApi, photoPicker);
export const deleteMyPhoto = new DeleteMyPhotoUseCase(accountApi);
export const getPhotoSource = new GetPhotoSourceUseCase(accountApi);
