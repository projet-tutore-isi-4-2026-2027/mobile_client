import { useRouter } from 'expo-router';
import { ActivityIndicator, Button, Text } from 'react-native-paper';
import { messageFromError } from '@/core/errors/error-messages';
import { useTranslation } from '@/core/i18n';
import FormMessage from '@/core/ui/form-message';
import Illustration from '@/core/ui/illustration';
import ScreenContainer from '@/core/ui/screen-container';
import ProfileForm from '../components/profile-form';
import { useMyAccount } from '../view-models/account-query';

const ProfileScreen = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { data: account, isPending, error, refetch } = useMyAccount();

  return (
    <ScreenContainer>
      <Text variant="headlineMedium">{t('account.profile.title')}</Text>
      {isPending && <ActivityIndicator />}
      {account && <ProfileForm key={account.id} account={account} />}
      {!account && !isPending && (
        <>
          <Illustration name="erreur" />
          <FormMessage error={error ? messageFromError(error) : null} />
          <Button mode="outlined" icon="refresh" onPress={() => refetch()}>
            {t('common.retry')}
          </Button>
        </>
      )}
      <Button mode="text" onPress={() => router.back()}>
        {t('common.back')}
      </Button>
    </ScreenContainer>
  );
};

export default ProfileScreen;
