import { useState } from 'react';
import { messageFromError } from '../../../core/errors/error-messages';
import { loginWithGoogle } from '../../auth.module';
import { useAuthStore } from '../auth.store';

export const useGoogleViewModel = (onError: (message: string | null) => void) => {
  const setStatus = useAuthStore((state) => state.setStatus);
  const [googleLoading, setGoogleLoading] = useState(false);

  const signInWithGoogle = async () => {
    setGoogleLoading(true);
    onError(null);
    try {
      await loginWithGoogle.execute();
      setStatus('signedIn');
    } catch (e) {
      onError(messageFromError(e));
    } finally {
      setGoogleLoading(false);
    }
  };

  return { googleLoading, signInWithGoogle };
};
