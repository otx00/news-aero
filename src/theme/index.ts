import { colors } from './colors';
import { typography } from './typography';
import { spacing, borderRadius, shadows } from './spacing';

/**
 * Complete theme configuration for NEWS AERO
 * Optimized for reference resolution: 1290 × 2796 px (iPhone 14 Pro Max)
 */

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,

  // Layout dimensions
  layout: {
    screenWidth: 1290,
    screenHeight: 2796,
    maxContentWidth: 1200,
    headerHeight: 60,
    tabBarHeight: 80,
    safeAreaTop: 59,
    safeAreaBottom: 34,
  },

  // Component specific sizes
  components: {
    button: {
      height: {
        sm: 36,
        md: 44,
        lg: 52,
      },
      paddingX: {
        sm: 12,
        md: 20,
        lg: 28,
      },
    },
    input: {
      height: 48,
      borderWidth: 1,
    },
    card: {
      borderRadius: 16,
      padding: 16,
    },
  },
};

export type Theme = typeof theme;

export { colors } from './colors';
export { typography } from './typography';
export { spacing, borderRadius, shadows } from './spacing';

