import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2563EB', // Mavi - eğitim teması
    primaryContainer: '#DBEAFE',
    secondary: '#7C3AED', // Mor - yaratıcılık
    secondaryContainer: '#EDE9FE',
    tertiary: '#059669', // Yeşil - başarı
    tertiaryContainer: '#D1FAE5',
    surface: '#FFFFFF',
    surfaceVariant: '#F8FAFC',
    background: '#F1F5F9',
    error: '#DC2626',
    errorContainer: '#FEE2E2',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onTertiary: '#FFFFFF',
    onSurface: '#1E293B',
    onSurfaceVariant: '#64748B',
    onBackground: '#1E293B',
    onError: '#FFFFFF',
    outline: '#CBD5E1',
    outlineVariant: '#E2E8F0',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#334155',
    inverseOnSurface: '#F8FAFC',
    inversePrimary: '#93C5FD',
    elevation: {
      level0: 'transparent',
      level1: '#FFFFFF',
      level2: '#FFFFFF',
      level3: '#FFFFFF',
      level4: '#FFFFFF',
      level5: '#FFFFFF',
    },
  },
  fonts: {
    ...MD3LightTheme.fonts,
  },
  roundness: 12,
}; 