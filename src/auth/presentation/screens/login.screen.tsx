import { Button, Text } from 'react-native-paper';
import { useTranslation } from '@/core/i18n';
import BrandMark from '@/core/ui/brand-mark';
import FormMessage from '@/core/ui/form-message';
import MutedText from '@/core/ui/muted-text';
import TextField from '@/core/ui/text-field';
import OrDivider from '@/core/ui/or-divider';
import PasswordField from '@/core/ui/password-field';
import ScreenContainer from '@/core/ui/screen-container';
import { authStyles } from '../components/auth-styles';
import GoogleButton from '../components/google-button';
import { useLoginViewModel } from '../view-models/use-login.view-model';

const LoginScreen = () => {
  const { t } = useTranslation();
  const vm = useLoginViewModel();

  return (
    <ScreenContainer>
      <BrandMark />
      <Text variant="headlineMedium" style={authStyles.title}>
        {t('auth.login.title')}
      </Text>
      <MutedText style={authStyles.subtitle}>{t('auth.login.subtitle')}</MutedText>
      <TextField
        label={t('auth.field.email')}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={vm.email}
        onChangeText={vm.setEmail}
      />
      <PasswordField
        label={t('auth.field.password')}
        value={vm.password}
        onChangeText={vm.setPassword}
      />
      <FormMessage error={vm.error} />
      <Button
        mode="contained"
        style={authStyles.button}
        contentStyle={authStyles.buttonContent}
        onPress={vm.submit}
        loading={vm.loading}
        disabled={vm.busy}
      >
        {t('auth.login.submit')}
      </Button>
      <Button mode="text" onPress={vm.goToForgotPassword} disabled={vm.busy}>
        {t('auth.login.forgotPassword')}
      </Button>
      <OrDivider />
      <Button
        mode="outlined"
        icon="cellphone"
        style={authStyles.button}
        contentStyle={authStyles.buttonContent}
        onPress={vm.goToPhoneLogin}
        disabled={vm.busy}
      >
        {t('auth.phone.continue')}
      </Button>
      <GoogleButton onPress={vm.signInWithGoogle} disabled={vm.busy} />
      <Button mode="text" onPress={vm.goToRegister} disabled={vm.busy}>
        {t('auth.login.toRegister')}
      </Button>
    </ScreenContainer>
  );
};

export default LoginScreen;
