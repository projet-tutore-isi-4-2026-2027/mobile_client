import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { messageFromError } from '@/core/errors/error-messages';
import { currentLanguage, translate } from '@/core/i18n';
import { loginWithPhone, requestPhoneCode } from '../../auth.module';
import { useAuthStore } from '../state/auth.store';
import { RESEND_DELAY_SECONDS, useCountdown } from './use-countdown';

export const usePhoneVerificationViewModel = () => {
  const { phoneNumber } = useLocalSearchParams<{ phoneNumber: string }>();
  const setStatus = useAuthStore((state) => state.setStatus);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { secondsLeft, restart } = useCountdown(RESEND_DELAY_SECONDS);

  const submit = async () => {
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      await loginWithPhone.execute(phoneNumber, code);
      setStatus('signedIn');
    } catch (e) {
      setError(messageFromError(e));
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setError(null);
    setInfo(null);
    try {
      await requestPhoneCode.execute(phoneNumber, currentLanguage());
      restart(RESEND_DELAY_SECONDS);
      setInfo(translate('auth.code.resent'));
    } catch (e) {
      setError(messageFromError(e));
    }
  };

  return { phoneNumber, code, setCode, error, info, loading, secondsLeft, submit, resend };
};
