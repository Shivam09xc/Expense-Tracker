import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, borderRadius, spacing } from '../utils/theme';

/**
 * Custom button component with gradient background
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - Button text
 * @param {Function} props.onPress - Button press handler
 * @param {string} props.variant - Button variant (primary, secondary, outline, text)
 * @param {string} props.size - Button size (small, medium, large)
 * @param {boolean} props.isLoading - Show loading indicator
 * @param {boolean} props.disabled - Disable button
 * @param {Object} props.style - Additional style for the button
 * @param {Object} props.textStyle - Additional style for the button text
 * @param {Array} props.gradientColors - Custom gradient colors
 */
const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  disabled = false,
  style,
  textStyle,
  gradientColors,
  ...props
}) => {
  // Determine button styles based on variant and size
  const getButtonStyles = () => {
    const baseStyle = styles.button;
    const sizeStyle = styles[`${size}Button`];
    
    // For outline and text variants, we don't use gradient
    if (variant === 'outline' || variant === 'text') {
      return [baseStyle, sizeStyle, styles[`${variant}Button`], style];
    }
    
    return [baseStyle, sizeStyle, style];
  };
  
  // Determine text styles based on variant and size
  const getTextStyles = () => {
    const baseStyle = styles.buttonText;
    const sizeStyle = styles[`${size}Text`];
    const variantStyle = styles[`${variant}Text`];
    
    return [baseStyle, sizeStyle, variantStyle, textStyle];
  };
  
  // Determine gradient colors based on variant
  const getGradientColors = () => {
    if (gradientColors) return gradientColors;
    
    if (disabled) return [colors.disabled, colors.disabled];
    
    switch (variant) {
      case 'secondary':
        return colors.gradients.secondary;
      default:
        return colors.gradients.primary;
    }
  };
  
  // Render button content
  const renderContent = () => (
    <>
      {isLoading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'outline' || variant === 'text' ? colors.primary : 'white'} 
        />
      ) : (
        <Text style={getTextStyles()}>{title}</Text>
      )}
    </>
  );
  
  // For outline and text variants, we don't use gradient
  if (variant === 'outline' || variant === 'text') {
    return (
      <TouchableOpacity
        style={getButtonStyles()}
        onPress={onPress}
        disabled={disabled || isLoading}
        activeOpacity={0.7}
        {...props}
      >
        {renderContent()}
      </TouchableOpacity>
    );
  }
  
  // For primary and secondary variants, use gradient background
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.7}
      style={[styles.buttonContainer, style]}
      {...props}
    >
      <LinearGradient
        colors={getGradientColors()}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={getButtonStyles()}
      >
        {renderContent()}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 3px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  buttonText: {
    fontFamily: typography.fontFamily.medium,
    textAlign: 'center',
  },
  // Size variations
  smallButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  mediumButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  largeButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  // Text size variations
  smallText: {
    fontSize: typography.fontSize.sm,
  },
  mediumText: {
    fontSize: typography.fontSize.md,
  },
  largeText: {
    fontSize: typography.fontSize.lg,
  },
  // Variant styles
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  textButton: {
    backgroundColor: 'transparent',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  // Text colors based on variant
  primaryText: {
    color: 'white',
  },
  secondaryText: {
    color: 'white',
  },
  outlineText: {
    color: colors.primary,
  },
  textText: {
    color: colors.primary,
  },
});

export default Button;