import { useQuery } from '@tanstack/react-query';
import { getPhotoSource } from '../../account.module';

/** Source d'image (adresse + jeton) d'une photo de profil. */
export const usePhotoSource = (photoUrl: string | null) =>
  useQuery({
    queryKey: ['account', 'photo-source', photoUrl],
    queryFn: () => getPhotoSource.execute(photoUrl!),
    enabled: !!photoUrl,
    staleTime: 60_000,
  });
