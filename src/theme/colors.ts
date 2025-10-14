/**
 * Design Tokens - Colors
 * Based on NEWS AERO brand identity
 * Reference resolution: 1290 × 2796 px (iPhone 14 Pro Max)
 */

export const colors = {
  // Primary Colors
  primary: {
    main: '#0057B8', // Bleu aérien
    light: '#3A7BC8',
    dark: '#003D82',
    contrast: '#FFFFFF',
  },

  // Secondary Colors
  secondary: {
    main: '#4A90E2',
    light: '#7FB3F0',
    dark: '#2E5F9E',
  },

  // Neutral Colors
  neutral: {
    white: '#FFFFFF',
    black: '#1A1A1A',
    gray100: '#F5F5F5',
    gray200: '#E5E5E5',
    gray300: '#D4D4D4',
    gray400: '#A3A3A3',
    gray500: '#737373',
    gray600: '#525252',
    gray700: '#404040',
    gray800: '#262626',
    gray900: '#171717',
  },

  // Semantic Colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Background Colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB',
    tertiary: '#F3F4F6',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },

  // Text Colors
  text: {
    primary: '#1A1A1A',
    secondary: '#525252',
    tertiary: '#737373',
    inverse: '#FFFFFF',
    link: '#0057B8',
    disabled: '#A3A3A3',
  },

  // Border Colors
  border: {
    light: '#E5E5E5',
    medium: '#D4D4D4',
    dark: '#A3A3A3',
  },

  // Category Colors
  category: {
    airlines: '#0057B8',
    airports: '#10B981',
    bizjets: '#8B5CF6',
    institutions: '#EF4444',
    formations: '#F59E0B',
    accords: '#3B82F6',
  },
};

export type Colors = typeof colors;

