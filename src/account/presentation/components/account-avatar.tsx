import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';
import { Avatar, useTheme } from 'react-native-paper';
import type { Account } from '../../application/ports/account-api.port';
import { usePhotoSource } from '../view-models/use-photo-source';

const initials = (account: Account) =>
  `${account.firstName?.[0] ?? ''}${account.lastName?.[0] ?? ''}`.toUpperCase() || '?';

/** Photo de profil, ou initiales en son absence. */
const AccountAvatar = ({ account, size = 72 }: { account: Account; size?: number }) => {
  const theme = useTheme();
  const { data: source } = usePhotoSource(account.photoUrl);

  if (source) {
    return (
      <Image
        source={source}
        style={[
          styles.photo,
          {
            backgroundColor: theme.colors.surfaceVariant,
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
        contentFit="cover"
        cachePolicy="disk"
      />
    );
  }
  return (
    <Avatar.Text
      size={size}
      label={initials(account)}
      style={{ backgroundColor: theme.colors.surfaceVariant }}
      color={theme.colors.onSurface}
    />
  );
};

const styles = StyleSheet.create({
  photo: { borderWidth: StyleSheet.hairlineWidth, borderColor: 'transparent' },
});

export default AccountAvatar;
