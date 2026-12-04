import { Button, Text } from 'react-native-paper';
import { useTranslation } from '@/core/i18n';
import FormMessage from '@/core/ui/form-message';
import PasswordField from '@/core/ui/password-field';
import ScreenContainer from '@/core/ui/screen-container';
import { authStyles } from '../components/auth-styles';
import { useChangePasswordViewModel } from '../view-models/use-change-password.view-model';

const ChangePasswordScreen = () => {
  const { t } = useTranslation();
  const vm = useChangePasswordViewModel();

  return (
    <ScreenContainer>
      <Text variant="headlineMedium" style={authStyles.title}>
        {t('auth.changePassword.title')}
      </Text>
      <PasswordField
        label={t('auth.field.currentPassword')}
        value={vm.currentPassword}
        onChangeText={vm.setCurrentPassword}
      />
      <PasswordField
        label={t('auth.field.newPasswordHint')}
        value={vm.newPassword}
        onChangeText={vm.setNewPassword}
      />
      <PasswordField
        label={t('auth.field.confirmPassword')}
        value={vm.confirmation}
        onChangeText={vm.setConfirmation}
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
        {t('auth.changePassword.submit')}
      </Button>
      <Button mode="text" onPress={vm.goBack} disabled={vm.loading}>
        {t('common.back')}
      </Button>
    </ScreenContainer>
  );
};

export default ChangePasswordScreen;
