import { useRouter } from 'expo-router';
import { useState } from 'react';
import { messageFromError } from '@/core/errors/error-messages';
import { translate } from '@/core/i18n';
import { changePassword } from '../../auth.module';

export const useChangePasswordViewModel = () => {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      await changePassword.execute(currentPassword, newPassword, confirmation);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmation('');
      setInfo(translate('auth.changePassword.done'));
    } catch (e) {
      setError(messageFromError(e));
    } finally {
      setLoading(false);
    }
  };

  return {
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmation,
    setConfirmation,
    error,
    info,
    loading,
    submit,
    goBack: () => router.back(),
  };
};
