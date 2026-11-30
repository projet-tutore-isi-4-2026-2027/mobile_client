import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { AppError } from '../../../core/errors/app-error';
import { messageFromError } from '../../../core/errors/error-messages';
import { requestEmailCode, verifyEmail } from '../../auth.module';
import { useAuthStore } from '../auth.store';

export const useEmailVerificationViewModel = () => {
  const { email, resendIn } = useLocalSearchParams<{ email: string; resendIn?: string }>();
  const setStatus = useAuthStore((state) => state.setStatus);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(Number(resendIn ?? 60));

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const submit = async () => {
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      await verifyEmail.execute(email, code);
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
      const delivery = await requestEmailCode.execute(email);
      setSecondsLeft(delivery.resendAvailableInSeconds);
      setInfo('Un nouveau code vient d’être envoyé.');
    } catch (e) {
      if (e instanceof AppError && e.extra.retryAfterSeconds) setSecondsLeft(e.extra.retryAfterSeconds);
      setError(messageFromError(e));
    }
  };

  return { email, code, setCode, error, info, loading, secondsLeft, submit, resend };
};
