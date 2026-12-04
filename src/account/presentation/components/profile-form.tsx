import { StyleSheet, View } from 'react-native';
import { Button, SegmentedButtons, Text, useTheme } from 'react-native-paper';
import { isLanguage, useTranslation } from '@/core/i18n';
import { controlHeight } from '@/core/theme/theme';
import FormMessage from '@/core/ui/form-message';
import TextField from '@/core/ui/text-field';
import type { Account } from '../../application/ports/account-api.port';
import { useProfileViewModel } from '../view-models/use-profile.view-model';
import AccountAvatar from './account-avatar';

const ProfileForm = ({ account }: { account: Account }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const vm = useProfileViewModel(account);

  return (
    <>
      <View style={styles.photoRow}>
        <AccountAvatar account={account} size={88} />
        <View style={styles.photoActions}>
          <Button
            mode="outlined"
            compact
            onPress={vm.changePhoto}
            loading={vm.photoBusy}
            disabled={vm.photoBusy}
          >
            {t('account.photo.change')}
          </Button>
          {account.photoUrl && (
            <Button
              mode="text"
              compact
              textColor={theme.colors.error}
              onPress={vm.removePhoto}
              disabled={vm.photoBusy}
            >
              {t('account.photo.remove')}
            </Button>
          )}
        </View>
      </View>
      <TextField
        label={t('account.field.firstName')}
        autoComplete="given-name"
        value={vm.firstName}
        onChangeText={vm.setFirstName}
        maxLength={50}
      />
      <TextField
        label={t('account.field.lastName')}
        autoComplete="family-name"
        value={vm.lastName}
        onChangeText={vm.setLastName}
        maxLength={50}
      />
      <Text variant="labelLarge" style={{ color: theme.colors.onSurfaceVariant }}>
        {t('account.field.language')}
      </Text>
      <SegmentedButtons
        value={vm.locale}
        onValueChange={(value) => isLanguage(value) && vm.setLocale(value)}
        buttons={[
          { value: 'fr', label: 'Français' },
          { value: 'en', label: 'English' },
        ]}
      />
      <FormMessage error={vm.error} info={vm.info} />
      <Button
        mode="contained"
        contentStyle={styles.cta}
        onPress={vm.save}
        loading={vm.saving}
        disabled={vm.saving}
      >
        {t('account.profile.save')}
      </Button>
    </>
  );
};

const styles = StyleSheet.create({
  photoRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  photoActions: { gap: 4, alignItems: 'flex-start' },
  cta: { height: controlHeight },
});

export default ProfileForm;
