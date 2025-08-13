import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, borderRadius, shadows } from '../utils/theme';

/**
 * Card component for displaying content in a card layout
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {Object} props.style - Additional style for the card
 * @param {Function} props.onPress - Card press handler
 * @param {string} props.variant - Card variant (default, outlined, flat)
 * @param {boolean} props.disabled - Disable card interaction
 */
const Card = ({
  children,
  style,
  onPress,
  variant = 'default',
  disabled = false,
  ...props
}) => {
  // Get card styles based on variant
  const getCardStyles = () => {
    const baseStyle = styles.card;
    const variantStyle = styles[`${variant}Card`] || {};
    
    return [baseStyle, variantStyle, style];
  };
  
  // If onPress is provided, make the card touchable
  if (onPress) {
    return (
      <TouchableOpacity
        style={getCardStyles()}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }
  
  // Otherwise, render a regular View
  return (
    <View style={getCardStyles()} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: 16,
    marginVertical: 8,
    ...shadows.small,
  },
  // Variant styles
  outlinedCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  flatCard: {
    backgroundColor: colors.card,
    shadowOpacity: 0,
    elevation: 0,
    padding: 0,
    marginVertical: 4,
  },
});

export default Card;