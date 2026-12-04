import { useRouter } from 'expo-router';
import { useState } from 'react';
import { AppError } from '@/core/errors/app-error';
import { messageFromError } from '@/core/errors/error-messages';
import { currentLanguage } from '@/core/i18n';
import { loginWithEmail, requestEmailCode } from '../../auth.module';
import { useAuthStore } from '../state/auth.store';
import { useGoogleViewModel } from './use-google.view-model';

export const useLoginViewModel = () => {
  const router = useRouter();
  const setStatus = useAuthStore((state) => state.setStatus);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { googleLoading, signInWithGoogle } = useGoogleViewModel(setError);

  /** Mot de passe correct mais adresse jamais confirmée : nouveau code, puis écran de confirmation. */
  const goToVerification = async () => {
    await requestEmailCode.execute(email, currentLanguage());
    router.push({ pathname: '/email-verification', params: { email: email.trim().toLowerCase() } });
  };

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      await loginWithEmail.execute(email, password);
      setStatus('signedIn');
    } catch (e) {
      try {
        if (e instanceof AppError && e.code === 'AUTH_EMAIL_NOT_VERIFIED') await goToVerification();
        else setError(messageFromError(e));
      } catch (inner) {
        setError(messageFromError(inner));
      }
    } finally {
      setLoading(false);
    }
  };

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
    goToRegister: () => router.push('/register'),
    goToPhoneLogin: () => router.push('/phone-login'),
    goToForgotPassword: () => router.push({ pathname: '/forgot-password', params: { email } }),
  };
};
