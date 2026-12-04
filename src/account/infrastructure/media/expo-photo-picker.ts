import * as ImagePicker from 'expo-image-picker';
import { AppError } from '@/core/errors/app-error';
import type { PickedPhoto } from '../../application/ports/account-api.port';
import type { PhotoPicker } from '../../application/ports/photo-picker.port';

/** Galerie du téléphone (expo-image-picker), photo recadrée au carré. Le serveur accepte JPEG, PNG et WebP. */
export class ExpoPhotoPicker implements PhotoPicker {
  async pick(): Promise<PickedPhoto | null> {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) throw new AppError('PHOTO_PERMISSION_DENIED');

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (result.canceled || !result.assets[0]) return null;

    const asset = result.assets[0];
    return {
      uri: asset.uri,
      fileName: asset.fileName ?? 'photo.jpg',
      mimeType: asset.mimeType ?? 'image/jpeg',
    };
  }
}
