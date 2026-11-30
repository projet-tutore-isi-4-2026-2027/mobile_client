import { MD3LightTheme, MD3Theme } from 'react-native-paper';

export const theme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 3,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#000000',
    onPrimary: '#FFFFFF',
    primaryContainer: '#E8E8E8',
    onPrimaryContainer: '#000000',
    secondary: '#424242',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    outline: '#757575',
    error: '#B3261E',
  },
};
