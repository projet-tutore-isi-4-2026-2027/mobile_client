import { Image, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { controlHeight, radii } from '@/core/theme/theme';
import { useTranslation } from '@/core/i18n';

const googleLogo = require('@/assets/images/google.png');

const GoogleButton = ({ onPress, disabled }: { onPress: () => void; disabled: boolean }) => {
  const { t } = useTranslation();

  return (
    <Button
      mode="outlined"
      icon={({ size }) => (
        <Image source={googleLogo} style={{ width: size, height: size }} resizeMode="contain" />
      )}
      style={styles.button}
      contentStyle={styles.content}
      onPress={onPress}
      disabled={disabled}
    >
      {t('auth.google.continue')}
    </Button>
  );
};

const styles = StyleSheet.create({
  button: { borderRadius: radii.pill },
  content: { height: controlHeight },
});

export default GoogleButton;
