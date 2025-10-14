import { useState, useEffect } from 'react';
import { Dimensions, ScaledSize } from 'react-native';
import { isWeb, getResponsiveDimensions } from '../utils/platform';

interface ResponsiveDimensions {
  width: number;
  height: number;
  isDesktop: boolean;
  isTablet: boolean;
  isMobile: boolean;
  maxWidth: number;
}

/**
 * Hook to get responsive dimensions
 * Useful for web adaptation
 */
export const useResponsive = (): ResponsiveDimensions => {
  const [dimensions, setDimensions] = useState(() => {
    const { width, height, isDesktop, maxWidth } = getResponsiveDimensions();
    return {
      width,
      height,
      isDesktop,
      isTablet: !isDesktop && width >= 768,
      isMobile: width < 768,
      maxWidth,
    };
  });

  useEffect(() => {
    const onChange = ({ window }: { window: ScaledSize }) => {
      const { width, height, isDesktop, maxWidth } = getResponsiveDimensions();
      setDimensions({
        width,
        height,
        isDesktop,
        isTablet: !isDesktop && width >= 768,
        isMobile: width < 768,
        maxWidth,
      });
    };

    const subscription = Dimensions.addEventListener('change', onChange);

    return () => {
      subscription?.remove();
    };
  }, []);

  return dimensions;
};

/**
 * Hook to detect if user is on web
 */
export const useIsWeb = (): boolean => {
  return isWeb;
};

/**
 * Hook to get platform-specific value
 */
export const usePlatformValue = <T,>(webValue: T, mobileValue: T): T => {
  return isWeb ? webValue : mobileValue;
};

