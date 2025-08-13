import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import { colors, typography, spacing, borderRadius } from '../utils/theme';
import { formatCurrency, formatDate } from '../utils/formatters';

/**
 * ExpenseItem component for displaying expense information in a list
 * 
 * @param {Object} props - Component props
 * @param {Object} props.expense - Expense data
 * @param {Function} props.onPress - Press handler
 * @param {boolean} props.showGroup - Whether to show group name
 */
const ExpenseItem = ({ expense, onPress, showGroup = false }) => {
  // Get category icon based on expense category
  const getCategoryIcon = (category) => {
    const icons = {
      food: 'restaurant-outline',
      transportation: 'car-outline',
      entertainment: 'film-outline',
      shopping: 'cart-outline',
      utilities: 'flash-outline',
      housing: 'home-outline',
      health: 'medical-outline',
      education: 'school-outline',
      travel: 'airplane-outline',
      other: 'ellipsis-horizontal-outline',
    };
    
    return icons[category?.toLowerCase()] || 'ellipsis-horizontal-outline';
  };
  
  // Get category color based on expense category
  const getCategoryColor = (category) => {
    const categoryColors = {
      food: '#FF6B6B',
      transportation: '#4ECDC4',
      entertainment: '#FFD166',
      shopping: '#FF9F1C',
      utilities: '#6A0572',
      housing: '#1A535C',
      health: '#F25F5C',
      education: '#247BA0',
      travel: '#2EC4B6',
      other: '#9B9B9B',
    };
    
    return categoryColors[category?.toLowerCase()] || '#9B9B9B';
  };
  
  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.container}>
        <View style={[styles.iconContainer, { backgroundColor: getCategoryColor(expense.category) }]}>
          <Ionicons name={getCategoryIcon(expense.category)} size={24} color="white" />
        </View>
        
        <View style={styles.contentContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {expense.title}
            </Text>
            <Text style={styles.amount}>
              {formatCurrency(expense.amount)}
            </Text>
          </View>
          
          <View style={styles.detailsRow}>
            {showGroup && expense.group && (
              <Text style={styles.groupName} numberOfLines={1}>
                {expense.group.name}
              </Text>
            )}
            
            <Text style={styles.date}>
              {formatDate(expense.date)}
            </Text>
            
            <Text style={styles.paidBy} numberOfLines={1}>
              Paid by: {expense.paidBy?.name || 'Unknown'}
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: spacing.xs,
    padding: spacing.md,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  contentContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.md,
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  amount: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.fontSize.md,
    color: colors.text,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupName: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.xs,
    color: colors.primary,
    backgroundColor: `${colors.primary}20`,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.xs,
    marginRight: spacing.sm,
  },
  date: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  paidBy: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    flex: 1,
  },
});

export default ExpenseItem;