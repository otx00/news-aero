import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { theme } from '../theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'default',
}) => {
  const cardStyles = [styles.card, styles[`card_${variant}`], style];

  if (onPress) {
    return (
      <TouchableOpacity style={cardStyles} onPress={onPress} activeOpacity={0.7}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyles}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.components.card.borderRadius,
    padding: theme.components.card.padding,
    backgroundColor: theme.colors.background.primary,
  },
  card_default: {
    ...theme.shadows.sm,
  },
  card_elevated: {
    ...theme.shadows.md,
  },
  card_outlined: {
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    ...theme.shadows.none,
  },
});

