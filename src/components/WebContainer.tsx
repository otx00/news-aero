import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';
import { theme } from '../theme';

interface WebContainerProps {
  children: React.ReactNode;
}

/**
 * Container component that centers content on web for better UX
 * On mobile, takes full width
 */
export const WebContainer: React.FC<WebContainerProps> = ({ children }) => {
  const { isDesktop, maxWidth } = useResponsive();

  if (Platform.OS !== 'web') {
    return <>{children}</>;
  }

  return (
    <View style={styles.outerContainer}>
      <View
        style={[
          styles.innerContainer,
          isDesktop && {
            maxWidth,
            ...theme.shadows.lg,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#F3F4F6', // Light gray background on desktop
    alignItems: 'center',
  },
  innerContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: theme.colors.background.primary,
  },
});

