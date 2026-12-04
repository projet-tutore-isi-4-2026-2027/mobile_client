import { useTranslation } from '@/core/i18n';
import CodeForm from '../components/code-form';
import { useEmailVerificationViewModel } from '../view-models/use-email-verification.view-model';

const EmailVerificationScreen = () => {
  const { t } = useTranslation();
  const vm = useEmailVerificationViewModel();

  return (
    <CodeForm
      {...vm}
      title={t('auth.emailVerification.title')}
      description={t('auth.emailVerification.description', { email: vm.email })}
    />
  );
};

export default EmailVerificationScreen;
