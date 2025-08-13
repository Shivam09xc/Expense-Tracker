/**
 * Theme configuration for the app
 */

// Color palette
export const colors = {
  primary: '#6C63FF',
  secondary: '#FF6584',
  accent: '#43D8C9',
  success: '#4CAF50',
  warning: '#FFC107',
  error: '#F44336',
  danger: '#F44336',
  info: '#2196F3',
  background: '#F8F9FA',
  card: '#FFFFFF',
  white: '#FFFFFF',
  text: '#212121',
  textSecondary: '#757575',
  textLight: '#757575',
  lightGray: '#BDBDBD',
  border: '#E0E0E0',
  disabled: '#BDBDBD',
  lightPrimary: '#ECEAFF',
  gradientStart: '#6C63FF',
  gradientEnd: '#43D8C9',
  gradients: {
    primary: ['#6C63FF', '#43D8C9'],
  },
};

// Typography
export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
    heading: 'System',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
};

// Spacing
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Border radius
export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

// Shadows
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
};

// Animation durations
export const animationDurations = {
  short: 200,
  medium: 300,
  long: 500,
};

// Gradient configurations
export const gradients = {
  primary: [colors.gradientStart, colors.gradientEnd],
  secondary: [colors.secondary, colors.accent],
  success: [colors.success, '#2E7D32'],
  error: [colors.error, '#C62828'],
};

// Default theme
export default {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  animationDurations,
  gradients,
};