import {
  configureFonts,
  MD3DarkTheme,
  MD3LightTheme,
  MD3Theme,
  useTheme,
} from 'react-native-paper';

/**
 * Jetons du thème LightWay (cahier de conception, 6.3), communs au mobile et au web.
 * Le noir et les gris portent l'interface ; chaque couleur vive a un seul sens.
 */
export const neutral = {
  light: {
    background: '#FFFFFF',
    surface: '#F4F4F4',
    surfaceVariant: '#ECECEC',
    outline: '#E3E3E3',
    text: '#0D0D0D',
    textSecondary: '#5D5D5D',
    textTertiary: '#8F8F8F',
    primary: '#0D0D0D',
    onPrimary: '#FFFFFF',
  },
  dark: {
    background: '#0D0D0D',
    surface: '#212121',
    surfaceVariant: '#2F2F2F',
    outline: '#3A3A3A',
    text: '#ECECEC',
    textSecondary: '#B4B4B4',
    textTertiary: '#8F8F8F',
    primary: '#FFFFFF',
    onPrimary: '#0D0D0D',
  },
} as const;

/** Couleurs à sens unique : à n'utiliser que pour leur signification. */
export const semantic = {
  caution: { fill: '#FACC15', on: '#0D0D0D', textLight: '#A16207', textDark: '#FDE047' },
  slowDown: { fill: '#F97316', on: '#0D0D0D', textLight: '#C2410C', textDark: '#FB923C' },
  danger: { fill: '#DC2626', on: '#FFFFFF', textLight: '#B91C1C', textDark: '#F87171' },
  critical: { fill: '#7F1D1D', on: '#FFFFFF', textLight: '#7F1D1D', textDark: '#FCA5A5' },
  safe: { fill: '#16A34A', on: '#0D0D0D', textLight: '#15803D', textDark: '#4ADE80' },
  guidance: { fill: '#2563EB', on: '#FFFFFF', textLight: '#1D4ED8', textDark: '#60A5FA' },
  prevention: { fill: '#7C3AED', on: '#FFFFFF', textLight: '#6D28D9', textDark: '#A78BFA' },
  unconfirmed: { fill: '#8F8F8F', on: '#0D0D0D', textLight: '#5D5D5D', textDark: '#B4B4B4' },
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;
export const radii = { tag: 8, field: 14, sheet: 24, pill: 999 } as const;
/** Hauteur des boutons : compacte, style épuré. */
export const controlHeight = 44;

const fonts = configureFonts({
  config: {
    headlineLarge: { fontSize: 28, lineHeight: 36, fontWeight: '600', letterSpacing: -0.4 },
    headlineMedium: { fontSize: 24, lineHeight: 32, fontWeight: '600', letterSpacing: -0.3 },
    headlineSmall: { fontSize: 20, lineHeight: 28, fontWeight: '600', letterSpacing: -0.2 },
    titleLarge: { fontSize: 20, lineHeight: 28, fontWeight: '600', letterSpacing: -0.2 },
    titleMedium: { fontSize: 16, lineHeight: 24, fontWeight: '600', letterSpacing: 0 },
    bodyLarge: { fontSize: 16, lineHeight: 24, fontWeight: '400', letterSpacing: 0 },
    bodyMedium: { fontSize: 14, lineHeight: 20, fontWeight: '400', letterSpacing: 0 },
    bodySmall: { fontSize: 12, lineHeight: 16, fontWeight: '400', letterSpacing: 0 },
    labelLarge: { fontSize: 14, lineHeight: 20, fontWeight: '500', letterSpacing: 0 },
  },
});

const build = (base: MD3Theme, n: (typeof neutral)['light' | 'dark'], error: string): MD3Theme => ({
  ...base,
  roundness: radii.field,
  fonts,
  colors: {
    ...base.colors,
    primary: n.primary,
    onPrimary: n.onPrimary,
    primaryContainer: n.surfaceVariant,
    onPrimaryContainer: n.text,
    secondary: n.textSecondary,
    onSecondary: n.onPrimary,
    secondaryContainer: n.surfaceVariant,
    onSecondaryContainer: n.text,
    background: n.background,
    onBackground: n.text,
    surface: n.background,
    onSurface: n.text,
    surfaceVariant: n.surface,
    onSurfaceVariant: n.textSecondary,
    surfaceDisabled: n.surfaceVariant,
    onSurfaceDisabled: n.textTertiary,
    outline: n.outline,
    outlineVariant: n.outline,
    error,
    elevation: {
      level0: 'transparent',
      level1: n.surface,
      level2: n.surface,
      level3: n.surface,
      level4: n.surfaceVariant,
      level5: n.surfaceVariant,
    },
  },
});

export const lightTheme = build(MD3LightTheme, neutral.light, semantic.danger.textLight);
/** Thème sombre, imposé en conduite et suivi hors conduite selon le réglage du téléphone. */
export const darkTheme = build(MD3DarkTheme, neutral.dark, semantic.danger.textDark);

/** Thème courant et jetons neutres correspondants. */
export const useAppTheme = () => {
  const theme = useTheme();
  return { theme, tokens: theme.dark ? neutral.dark : neutral.light };
};
