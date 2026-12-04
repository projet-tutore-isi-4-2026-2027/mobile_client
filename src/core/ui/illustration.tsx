import { Image, ImageStyle, StyleProp } from 'react-native';
import { useTheme } from 'react-native-paper';

const sources = {
  light: {
    'code-sms': require('@/assets/images/illustrations/light/code-sms.png'),
    erreur: require('@/assets/images/illustrations/light/erreur.png'),
    'hors-connexion': require('@/assets/images/illustrations/light/hors-connexion.png'),
    notifications: require('@/assets/images/illustrations/light/notifications.png'),
    'trajet-sur': require('@/assets/images/illustrations/light/trajet-sur.png'),
    communaute: require('@/assets/images/illustrations/light/communaute.png'),
  },
  dark: {
    'code-sms': require('@/assets/images/illustrations/dark/code-sms.png'),
    erreur: require('@/assets/images/illustrations/dark/erreur.png'),
    'hors-connexion': require('@/assets/images/illustrations/dark/hors-connexion.png'),
    notifications: require('@/assets/images/illustrations/dark/notifications.png'),
    'trajet-sur': require('@/assets/images/illustrations/dark/trajet-sur.png'),
    communaute: require('@/assets/images/illustrations/dark/communaute.png'),
  },
};

export type IllustrationName = keyof typeof sources.light;

/** Illustration de la charte LightWay (240 × 192), en version claire ou sombre selon le thème. */
const Illustration = ({
  name,
  width = 160,
  style,
}: {
  name: IllustrationName;
  width?: number;
  style?: StyleProp<ImageStyle>;
}) => {
  const theme = useTheme();
  return (
    <Image
      source={sources[theme.dark ? 'dark' : 'light'][name]}
      style={[{ width, height: (width * 192) / 240, alignSelf: 'center' }, style]}
      resizeMode="contain"
      accessibilityIgnoresInvertColors
    />
  );
};

export default Illustration;
