import { Button, Text } from 'react-native-paper';
import { useTranslation } from '@/core/i18n';
import BrandMark from '@/core/ui/brand-mark';
import FormMessage from '@/core/ui/form-message';
import MutedText from '@/core/ui/muted-text';
import TextField from '@/core/ui/text-field';
import ScreenContainer from '@/core/ui/screen-container';
import { authStyles } from '../components/auth-styles';
import { usePhoneLoginViewModel } from '../view-models/use-phone-login.view-model';

const PhoneLoginScreen = () => {
  const { t } = useTranslation();
  const vm = usePhoneLoginViewModel();

  return (
    <ScreenContainer>
      <BrandMark />
      <Text variant="headlineMedium" style={authStyles.title}>
        {t('auth.phone.title')}
      </Text>
      <MutedText style={authStyles.subtitle}>{t('auth.phone.subtitle')}</MutedText>
      <TextField
        label={t('auth.field.phoneNumber')}
        placeholder="6 90 12 34 56"
        keyboardType="phone-pad"
        autoComplete="tel"
        left={<TextField.Affix text="+237" />}
        value={vm.phoneNumber}
        onChangeText={vm.setPhoneNumber}
      />
      <FormMessage error={vm.error} />
      <Button
        mode="contained"
        style={authStyles.button}
        contentStyle={authStyles.buttonContent}
        onPress={vm.submit}
        loading={vm.loading}
        disabled={vm.loading}
      >
        {t('auth.phone.submit')}
      </Button>
      <Button mode="text" onPress={vm.goBack} disabled={vm.loading}>
        {t('common.back')}
      </Button>
    </ScreenContainer>
  );
};

export default PhoneLoginScreen;
