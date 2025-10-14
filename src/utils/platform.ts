import { Platform, Dimensions } from 'react-native';

/**
 * Platform utilities for web/mobile compatibility
 */

export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isMobile = isIOS || isAndroid;

/**
 * Get responsive dimensions for web
 */
export const getResponsiveDimensions = () => {
  const { width, height } = Dimensions.get('window');
  
  if (isWeb) {
    // On web, limit max width for better UX
    const maxWidth = 600; // Mobile-like experience
    const actualWidth = Math.min(width, maxWidth);
    
    return {
      width: actualWidth,
      height,
      isDesktop: width > maxWidth,
      maxWidth,
    };
  }
  
  return {
    width,
    height,
    isDesktop: false,
    maxWidth: width,
  };
};

/**
 * Check if running in a mobile browser
 */
export const isMobileBrowser = () => {
  if (!isWeb) return false;
  
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  
  return (
    /android/i.test(userAgent) ||
    /iPad|iPhone|iPod/.test(userAgent) ||
    /Mobile/i.test(userAgent)
  );
};

/**
 * Check if device supports touch
 */
export const isTouchDevice = () => {
  if (!isWeb) return true;
  
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    (navigator as any).msMaxTouchPoints > 0
  );
};

/**
 * Get platform-specific styles
 */
export const getPlatformStyles = (webStyle: any, mobileStyle: any) => {
  return isWeb ? webStyle : mobileStyle;
};

/**
 * Check if PWA is installed
 */
export const isPWAInstalled = () => {
  if (!isWeb) return false;
  
  // Check if running in standalone mode (PWA)
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true
  );
};

