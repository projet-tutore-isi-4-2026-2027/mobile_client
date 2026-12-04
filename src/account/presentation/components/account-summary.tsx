import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Banner, Text } from 'react-native-paper';
import { useTranslation } from '@/core/i18n';
import { useMyAccount } from '../view-models/account-query';
import AccountAvatar from './account-avatar';

/** Résumé du profil pour l'accueil, avec un rappel tant que le profil n'est pas complété. */
const AccountSummary = ({ onCompleteProfile }: { onCompleteProfile: () => void }) => {
  const { t } = useTranslation();
  const { data: account, isPending } = useMyAccount();

  if (isPending) return <ActivityIndicator />;
  if (!account) return null;

  const name = [account.firstName, account.lastName].filter(Boolean).join(' ');

  return (
    <View style={styles.container}>
      <Banner
        visible={!account.profileCompleted}
        icon="account-edit"
        actions={[{ label: t('account.summary.complete'), onPress: onCompleteProfile }]}
      >
        {t('account.summary.incomplete')}
      </Banner>
      <View style={styles.row}>
        <AccountAvatar account={account} size={56} />
        <Text variant="titleLarge">{name || t('account.summary.anonymous')}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
});

export default AccountSummary;
