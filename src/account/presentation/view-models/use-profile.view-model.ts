import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { messageFromError } from '@/core/errors/error-messages';
import { Language, translate } from '@/core/i18n';
import type { Account } from '../../application/ports/account-api.port';
import { changeMyPhoto, deleteMyPhoto, updateMyAccount } from '../../account.module';
import { MY_ACCOUNT_KEY } from './account-query';

/**
 * Formulaire du profil. Le formulaire part du profil lu ; l'écran le recrée (key) quand
 * un autre profil est chargé.
 */
export const useProfileViewModel = (account: Account) => {
  const queryClient = useQueryClient();
  const [firstName, setFirstName] = useState(account.firstName ?? '');
  const [lastName, setLastName] = useState(account.lastName ?? '');
  const [locale, setLocale] = useState<Language>(account.locale);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSaved = (saved: Account | null, message: string) => {
    if (saved) queryClient.setQueryData(MY_ACCOUNT_KEY, saved);
    setError(null);
    setInfo(saved ? message : null);
  };

  const onFailed = (e: unknown) => {
    setInfo(null);
    setError(messageFromError(e));
    // Profil modifié ailleurs (ACCOUNT_VERSION_CONFLICT) : relire la version courante
    void queryClient.invalidateQueries({ queryKey: MY_ACCOUNT_KEY });
  };

  const save = useMutation({
    mutationFn: () => updateMyAccount.execute(account, { firstName, lastName, locale }),
    onSuccess: (saved) => onSaved(saved, translate('account.profile.saved')),
    onError: onFailed,
  });

  const changePhoto = useMutation({
    mutationFn: () => changeMyPhoto.execute(),
    onSuccess: (saved) => onSaved(saved, translate('account.photo.changed')),
    onError: onFailed,
  });

  const removePhoto = useMutation({
    mutationFn: () => deleteMyPhoto.execute(),
    onSuccess: (saved) => onSaved(saved, translate('account.photo.removed')),
    onError: onFailed,
  });

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    locale,
    setLocale,
    error,
    info,
    saving: save.isPending,
    photoBusy: changePhoto.isPending || removePhoto.isPending,
    save: () => save.mutate(),
    changePhoto: () => changePhoto.mutate(),
    removePhoto: () => removePhoto.mutate(),
  };
};
