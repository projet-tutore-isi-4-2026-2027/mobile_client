import { useRouter } from 'expo-router';
import { useState } from 'react';
import { messageFromError } from '@/core/errors/error-messages';
import { currentLanguage } from '@/core/i18n';
import { registerWithEmail } from '../../auth.module';
import { useGoogleViewModel } from './use-google.view-model';

export const useRegisterViewModel = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { googleLoading, signInWithGoogle } = useGoogleViewModel(setError);

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      const registration = await registerWithEmail.execute(email, password, currentLanguage());
      router.push({ pathname: '/email-verification', params: { email: registration.email } });
    } catch (e) {
      setError(messageFromError(e));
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
    goToLogin: () => router.push('/login'),
    goToPhoneLogin: () => router.push('/phone-login'),
  };
};
