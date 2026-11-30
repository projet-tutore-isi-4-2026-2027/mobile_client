import { useEffect } from 'react';
import { logout, restoreSession } from '../../auth.module';
import { useAuthStore } from '../auth.store';

export const useSessionBootstrap = () => {
  const setStatus = useAuthStore((state) => state.setStatus);

  useEffect(() => {
    restoreSession.execute().then((hasSession) => setStatus(hasSession ? 'signedIn' : 'signedOut'));
  }, [setStatus]);
};

export const useAuthStatus = () => useAuthStore((state) => state.status);

export const useSignOut = () => {
  const setStatus = useAuthStore((state) => state.setStatus);

  return async () => {
    await logout.execute();
    setStatus('signedOut');
  };
};
