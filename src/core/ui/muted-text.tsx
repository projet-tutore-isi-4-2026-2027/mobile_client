import { ComponentProps } from 'react';
import { Text, useTheme } from 'react-native-paper';

/** Texte secondaire (gris #5D5D5D / #B4B4B4). */
const MutedText = ({ style, variant = 'bodyLarge', ...props }: ComponentProps<typeof Text>) => {
  const theme = useTheme();
  return (
    <Text variant={variant} style={[{ color: theme.colors.onSurfaceVariant }, style]} {...props} />
  );
};

export default MutedText;
