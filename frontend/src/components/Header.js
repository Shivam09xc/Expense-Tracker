import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing } from '../utils/theme';

/**
 * Header component for screens
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - Header title
 * @param {boolean} props.showBackButton - Show back button
 * @param {Function} props.onBackPress - Back button press handler
 * @param {React.ReactNode} props.rightComponent - Component to render on the right side
 * @param {boolean} props.transparent - Transparent background
 * @param {Object} props.style - Additional style for the header container
 */
const Header = ({
  title,
  showBackButton = false,
  onBackPress,
  rightComponent,
  transparent = false,
  style,
}) => {
  if (transparent) {
    return (
      <View style={[styles.container, styles.transparentContainer, style]}>
        {showBackButton && (
          <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        )}
        
        <Text style={[styles.title, styles.transparentTitle]}>{title}</Text>
        
        <View style={styles.rightContainer}>
          {rightComponent}
        </View>
      </View>
    );
  }
  
  return (
    <LinearGradient
      colors={colors.gradients.primary}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.container, style]}
    >
      {showBackButton && (
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
      )}
      
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.rightContainer}>
        {rightComponent}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 60,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  transparentContainer: {
    backgroundColor: 'transparent',
  },
  backButton: {
    padding: spacing.xs,
    marginRight: spacing.sm,
  },
  title: {
    flex: 1,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.fontSize.lg,
    color: 'white',
    textAlign: 'center',
  },
  transparentTitle: {
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default Header;