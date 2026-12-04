import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, Divider, List, Text, useTheme } from 'react-native-paper';
import { AccountSummary } from '@/account/api';
import { useSignOut } from '@/auth/api';
import { useTranslation } from '@/core/i18n';
import { radii } from '@/core/theme/theme';
import Illustration from '@/core/ui/illustration';
import MutedText from '@/core/ui/muted-text';
import ScreenContainer from '@/core/ui/screen-container';

/** Accueil provisoire, en attendant la carte (contexte map). */
const HomeScreen = () => {
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();
  const signOut = useSignOut();

  return (
    <ScreenContainer>
      <Text variant="headlineMedium">{t('home.title')}</Text>
      <AccountSummary onCompleteProfile={() => router.push('/profile')} />
      <Illustration name="trajet-sur" width={192} />
      <MutedText variant="bodyMedium" style={styles.center}>
        {t('home.mapSoon')}
      </MutedText>
      <View
        style={[
          styles.menu,
          { borderColor: theme.colors.outline, backgroundColor: theme.colors.background },
        ]}
      >
        <List.Item
          title={t('home.profile')}
          left={(props) => <List.Icon {...props} icon="account-outline" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => router.push('/profile')}
        />
        <Divider />
        <List.Item
          title={t('home.changePassword')}
          left={(props) => <List.Icon {...props} icon="lock-outline" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => router.push('/change-password')}
        />
      </View>
      <Button mode="text" icon="logout" textColor={theme.colors.error} onPress={signOut}>
        {t('home.signOut')}
      </Button>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  menu: { borderWidth: 1, borderRadius: radii.field, overflow: 'hidden' },
});

export default HomeScreen;
