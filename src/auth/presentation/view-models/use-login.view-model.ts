import { useRouter } from 'expo-router';
import { useState } from 'react';
import { AppError } from '../../../core/errors/app-error';
import { messageFromError } from '../../../core/errors/error-messages';
import { loginWithEmail, requestEmailCode } from '../../auth.module';
import { normalizeEmail } from '../../application/credentials';
import { useAuthStore } from '../auth.store';
import { useGoogleViewModel } from './use-google.view-model';

export const useLoginViewModel = () => {
  const router = useRouter();
  const setStatus = useAuthStore((state) => state.setStatus);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { googleLoading, signInWithGoogle } = useGoogleViewModel(setError);

  const goToVerification = async () => {
    const delivery = await requestEmailCode.execute(email);
    router.push({
      pathname: '/email-verification',
      params: {
        email: normalizeEmail(email) ?? email,
        resendIn: String(delivery.resendAvailableInSeconds),
      },
    });
  };

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      await loginWithEmail.execute(email, password);
      setStatus('signedIn');
    } catch (e) {
      try {
        if (e instanceof AppError && e.code === 'AUTH_EMAIL_NOT_VERIFIED') {
          await goToVerification();
        } else {
          setError(messageFromError(e));
        }
      } catch (inner) {
        setError(messageFromError(inner));
      }
    } finally {
      setLoading(false);
    }
  };

  const goToRegister = () => router.push('/register');

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    busy: loading || googleLoading,
    loading,
    submit,
    signInWithGoogle,
    goToRegister,
  };
};
