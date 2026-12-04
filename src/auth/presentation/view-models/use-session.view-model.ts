import { useEffect } from 'react';
import { queryClient } from '@/core/query/query-client';
import { logout, restoreSession } from '../../auth.module';
import { useAuthStore } from '../state/auth.store';

export const useSessionBootstrap = () => {
  const setStatus = useAuthStore((state) => state.setStatus);

  useEffect(() => {
    restoreSession
      .execute()
      .then((hasSession) => setStatus(hasSession ? 'signedIn' : 'signedOut'))
      .catch(() => setStatus('signedOut'));
  }, [setStatus]);
};

export const useAuthStatus = () => useAuthStore((state) => state.status);

export const useSignOut = () => {
  const setStatus = useAuthStore((state) => state.setStatus);

  return async () => {
    await logout.execute();
    queryClient.clear();
    setStatus('signedOut');
  };
};
