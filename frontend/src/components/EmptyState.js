import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Button from './Button';
import { colors, typography, spacing } from '../utils/theme';

/**
 * EmptyState component to display when there's no data
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - Title text
 * @param {string} props.message - Message text
 * @param {string} props.buttonText - Button text
 * @param {Function} props.onButtonPress - Button press handler
 * @param {string} props.imageSource - Image source
 * @param {Object} props.style - Additional style for the container
 */
const EmptyState = ({
  title,
  message,
  buttonText,
  onButtonPress,
  imageSource,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {imageSource && (
        <Image 
          source={imageSource} 
          style={styles.image} 
          resizeMode="contain" 
        />
      )}
      
      {title && <Text style={styles.title}>{title}</Text>}
      
      {message && <Text style={styles.message}>{message}</Text>}
      
      {buttonText && onButtonPress && (
        <Button 
          title={buttonText} 
          onPress={onButtonPress} 
          variant="primary" 
          size="medium" 
          style={styles.button} 
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.fontSize.lg,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  message: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  button: {
    minWidth: 150,
  },
});

export default EmptyState;