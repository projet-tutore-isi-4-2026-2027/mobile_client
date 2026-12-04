import { useRouter } from 'expo-router';
import { useState } from 'react';
import { messageFromError } from '@/core/errors/error-messages';
import { currentLanguage } from '@/core/i18n';
import { requestPhoneCode } from '../../auth.module';

export const usePhoneLoginViewModel = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await requestPhoneCode.execute(phoneNumber, currentLanguage());
      router.push({ pathname: '/phone-verification', params: { phoneNumber: result.phoneNumber } });
    } catch (e) {
      setError(messageFromError(e));
    } finally {
      setLoading(false);
    }
  };

  return { phoneNumber, setPhoneNumber, error, loading, submit, goBack: () => router.back() };
};
