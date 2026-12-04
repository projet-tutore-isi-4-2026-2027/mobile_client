import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { messageFromError } from '@/core/errors/error-messages';
import { currentLanguage, translate } from '@/core/i18n';
import { requestPasswordReset } from '../../auth.module';

export const useForgotPasswordViewModel = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string }>();
  const [email, setEmail] = useState(params.email ?? '');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      const sentTo = await requestPasswordReset.execute(email, currentLanguage());
      setInfo(translate('auth.forgotPassword.sent', { email: sentTo }));
    } catch (e) {
      setError(messageFromError(e));
    } finally {
      setLoading(false);
    }
  };

  return { email, setEmail, error, info, loading, submit, goBack: () => router.back() };
};
