import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import { colors, typography, spacing, borderRadius } from '../utils/theme';
import { formatCurrency } from '../utils/formatters';

/**
 * GroupItem component for displaying group information in a list
 * 
 * @param {Object} props - Component props
 * @param {Object} props.group - Group data
 * @param {Function} props.onPress - Press handler
 */
const GroupItem = ({ group, onPress }) => {
  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <Ionicons name="people" size={24} color="white" />
        </View>
        
        <View style={styles.contentContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {group.name}
            </Text>
            {group.totalExpenses > 0 && (
              <Text style={styles.amount}>
                {formatCurrency(group.totalExpenses)}
              </Text>
            )}
          </View>
          
          <View style={styles.detailsRow}>
            <Text style={styles.description} numberOfLines={2}>
              {group.description || 'No description'}
            </Text>
          </View>
          
          <View style={styles.membersRow}>
            <Ionicons name="people-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.membersText}>
              {group.members?.length || 0} members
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
    backgroundColor: colors.primary,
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
    fontFamily: typography.fontFamily.semiBold,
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
    marginBottom: spacing.xs,
  },
  description: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  membersRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  membersText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
});

export default GroupItem;