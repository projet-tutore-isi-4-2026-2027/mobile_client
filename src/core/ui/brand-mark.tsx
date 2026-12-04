import { Image, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';

const light = require('@/assets/images/brand/symbol-light.png');
const dark = require('@/assets/images/brand/symbol-dark.png');

/** Symbole LightWay en tête des écrans d'accueil et d'authentification. */
const BrandMark = ({ size = 44 }: { size?: number }) => {
  const theme = useTheme();
  return (
    <Image
      source={theme.dark ? dark : light}
      style={[styles.mark, { width: size, height: size }]}
      resizeMode="contain"
      accessibilityLabel="LightWay"
    />
  );
};

const styles = StyleSheet.create({ mark: { marginBottom: 8 } });

export default BrandMark;
