import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../utils/theme';

const ExpenseDetailScreen = ({ route, navigation }) => {
  const { expenseId } = route.params;
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch expense details from API
    // For now, using mock data
    const mockExpense = {
      id: expenseId,
      title: 'Groceries',
      amount: 120.75,
      description: 'Weekly grocery shopping at Walmart. Bought fruits, vegetables, and snacks for the apartment.',
      date: '2023-06-01',
      paidBy: {
        id: '1',
        name: 'John Doe',
      },
      group: {
        id: '1',
        name: 'Roommates',
      },
      splits: [
        { id: '1', userId: '1', userName: 'John Doe', amount: 30.19, isPayer: true },
        { id: '2', userId: '2', userName: 'Sarah Smith', amount: 30.19, isPayer: false },
        { id: '3', userId: '3', userName: 'Mike Johnson', amount: 30.19, isPayer: false },
        { id: '4', userId: '4', userName: 'Emily Brown', amount: 30.18, isPayer: false },
      ],
    };
    
    // Simulate API delay
    setTimeout(() => {
      setExpense(mockExpense);
      setLoading(false);
    }, 1000);
  }, [expenseId]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Expense Details</Text>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-vertical" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.expenseHeader}>
          <Text style={styles.expenseTitle}>{expense.title}</Text>
          <Text style={styles.expenseAmount}>${expense.amount.toFixed(2)}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Paid by</Text>
              <Text style={styles.infoValue}>{expense.paidBy.name}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Date</Text>
              <Text style={styles.infoValue}>{expense.date}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Group</Text>
              <Text style={styles.infoValue}>{expense.group.name}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Split</Text>
              <Text style={styles.infoValue}>Equally</Text>
            </View>
          </View>

          {expense.description && (
            <View style={styles.descriptionContainer}>
              <Text style={styles.descriptionLabel}>Description</Text>
              <Text style={styles.descriptionText}>{expense.description}</Text>
            </View>
          )}
        </View>

        <View style={styles.splitsContainer}>
          <Text style={styles.splitsTitle}>Split Details</Text>
          
          {expense.splits.map(split => (
            <View key={split.id} style={styles.splitItem}>
              <View style={styles.splitUser}>
                <View style={styles.userInitial}>
                  <Text style={styles.initialText}>{split.userName.charAt(0)}</Text>
                </View>
                <Text style={styles.userName}>{split.userName}</Text>
                {split.isPayer && (
                  <View style={styles.payerBadge}>
                    <Text style={styles.payerText}>Paid</Text>
                  </View>
                )}
              </View>
              <Text style={styles.splitAmount}>${split.amount.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  moreButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  expenseHeader: {
    padding: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  expenseTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  expenseAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    margin: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  descriptionContainer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 16,
    marginTop: 8,
  },
  descriptionLabel: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 22,
  },
  splitsContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    margin: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 32,
  },
  splitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  splitItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  splitUser: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userInitial: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.lightPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  initialText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  userName: {
    fontSize: 16,
    color: colors.text,
  },
  payerBadge: {
    backgroundColor: colors.success,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 8,
  },
  payerText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '600',
  },
  splitAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
});

export default ExpenseDetailScreen;