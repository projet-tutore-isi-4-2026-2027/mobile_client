import { Button, Text } from 'react-native-paper';
import { useTranslation } from '@/core/i18n';
import FormMessage from '@/core/ui/form-message';
import Illustration from '@/core/ui/illustration';
import MutedText from '@/core/ui/muted-text';
import TextField from '@/core/ui/text-field';
import ScreenContainer from '@/core/ui/screen-container';
import { authStyles } from '../components/auth-styles';
import { useForgotPasswordViewModel } from '../view-models/use-forgot-password.view-model';

const ForgotPasswordScreen = () => {
  const { t } = useTranslation();
  const vm = useForgotPasswordViewModel();

  return (
    <ScreenContainer>
      <Illustration name="notifications" width={168} />
      <Text variant="headlineMedium" style={authStyles.title}>
        {t('auth.forgotPassword.title')}
      </Text>
      <MutedText style={authStyles.subtitle}>{t('auth.forgotPassword.subtitle')}</MutedText>
      <TextField
        label={t('auth.field.email')}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={vm.email}
        onChangeText={vm.setEmail}
      />
      <FormMessage error={vm.error} info={vm.info} />
      <Button
        mode="contained"
        style={authStyles.button}
        contentStyle={authStyles.buttonContent}
        onPress={vm.submit}
        loading={vm.loading}
        disabled={vm.loading}
      >
        {t('auth.forgotPassword.submit')}
      </Button>
      <Button mode="text" onPress={vm.goBack} disabled={vm.loading}>
        {t('common.back')}
      </Button>
    </ScreenContainer>
  );
};

export default ForgotPasswordScreen;
