import { StyleSheet } from 'react-native';
import { controlHeight, radii } from '@/core/theme/theme';

export const authStyles = StyleSheet.create({
  title: { marginTop: 4 },
  subtitle: { marginBottom: 8 },
  button: { borderRadius: radii.pill },
  buttonContent: { height: controlHeight },
});
