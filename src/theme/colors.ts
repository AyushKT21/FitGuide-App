export const DarkColors = {
  mode: 'dark' as const,
  background: '#0B0D10',
  surface: '#14171D',
  surfaceElevated: '#1C2028',
  surfacePressed: '#252A35',
  border: '#242933',
  borderLight: '#2E3440',

  accent: '#7CFF4F',
  accentDark: '#56C82E',
  accentSoft: 'rgba(124, 255, 79, 0.14)',

  musclePrimary: '#FF3B30',
  musclePrimarySoft: 'rgba(255, 59, 48, 0.16)',
  muscleSecondary: '#FF9500',
  muscleSecondarySoft: 'rgba(255, 149, 0, 0.16)',

  textPrimary: '#FFFFFF',
  textSecondary: '#9EA5B4',
  textMuted: '#687082',
  textOnAccent: '#0B0D10',

  danger: '#FF453A',
  tabBarBg: '#0E1014',
  anatomyBase: '#2C313B',
  anatomyIdle: '#4A5160',
  anatomyStroke: '#14171D',
  white: '#FFFFFF',
  black: '#000000',
};

export const LightColors = {
  mode: 'light' as const,
  background: '#F4F6F9',
  surface: '#FFFFFF',
  surfaceElevated: '#EEF2F6',
  surfacePressed: '#E3E8EF',
  border: '#E2E7EE',
  borderLight: '#CFD7E2',

  // Accessible vibrant green on light surfaces
  accent: '#22C55E',
  accentDark: '#16A34A',
  accentSoft: 'rgba(34, 197, 94, 0.13)',

  musclePrimary: '#E53935',
  musclePrimarySoft: 'rgba(229, 57, 53, 0.12)',
  muscleSecondary: '#F59E0B',
  muscleSecondarySoft: 'rgba(245, 158, 11, 0.14)',

  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textOnAccent: '#FFFFFF',

  danger: '#DC2626',
  tabBarBg: '#FFFFFF',
  anatomyBase: '#CBD5E1',
  anatomyIdle: '#94A3B8',
  anatomyStroke: '#F8FAFC',
  white: '#FFFFFF',
  black: '#000000',
};

export type ThemeColors = typeof DarkColors | typeof LightColors;

// Backwards-compatible default export for static references
export const Colors = DarkColors;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;
