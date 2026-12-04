import { useTranslation } from '@/core/i18n';
import CodeForm from '../components/code-form';
import { usePhoneVerificationViewModel } from '../view-models/use-phone-verification.view-model';

const PhoneVerificationScreen = () => {
  const { t } = useTranslation();
  const vm = usePhoneVerificationViewModel();

  return (
    <CodeForm
      {...vm}
      title={t('auth.phoneVerification.title')}
      description={t('auth.phoneVerification.description', { phoneNumber: vm.phoneNumber })}
    />
  );
};

export default PhoneVerificationScreen;
