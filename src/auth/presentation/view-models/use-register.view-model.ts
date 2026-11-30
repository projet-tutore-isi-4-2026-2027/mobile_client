import { useRouter } from 'expo-router';
import { useState } from 'react';
import { messageFromError } from '../../../core/errors/error-messages';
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
      const registration = await registerWithEmail.execute(email, password);
      router.push({
        pathname: '/email-verification',
        params: {
          email: registration.email,
          resendIn: String(registration.delivery.resendAvailableInSeconds),
        },
      });
    } catch (e) {
      setError(messageFromError(e));
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => router.push('/login');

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
    goToLogin,
  };
};
