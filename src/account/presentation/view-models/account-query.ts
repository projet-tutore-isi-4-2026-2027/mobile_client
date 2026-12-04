import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useLanguageStore } from '@/core/i18n';
import type { Account } from '../../application/ports/account-api.port';
import { getMyAccount } from '../../account.module';

export const MY_ACCOUNT_KEY = ['account', 'me'] as const;

/** Profil du conducteur connecté (TanStack Query). Sa langue devient la langue affichée (22.3). */
export const useMyAccount = () => {
  const setLanguage = useLanguageStore((state) => state.setLanguage);
  const query = useQuery<Account>({
    queryKey: MY_ACCOUNT_KEY,
    queryFn: () => getMyAccount.execute(),
  });

  const locale = query.data?.locale;
  useEffect(() => {
    if (locale) setLanguage(locale);
  }, [locale, setLanguage]);

  return query;
};
