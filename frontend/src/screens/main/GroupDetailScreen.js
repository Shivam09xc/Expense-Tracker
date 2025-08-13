import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../utils/theme';

const GroupDetailScreen = ({ route, navigation }) => {
  const { groupId } = route.params;
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('expenses');

  useEffect(() => {
    // TODO: Fetch group details, expenses and members from API
    // For now, using mock data
    const mockGroup = {
      id: groupId,
      name: 'Roommates',
      description: 'Monthly expenses for our apartment',
      totalExpenses: 1250.50,
      createdAt: '2023-05-15',
    };

    const mockExpenses = [
      { id: '1', title: 'Groceries', amount: 120.75, paidBy: 'John', date: '2023-06-01' },
      { id: '2', title: 'Electricity Bill', amount: 85.30, paidBy: 'Sarah', date: '2023-05-28' },
      { id: '3', title: 'Internet', amount: 60.00, paidBy: 'Mike', date: '2023-05-25' },
      { id: '4', title: 'Water Bill', amount: 45.50, paidBy: 'John', date: '2023-05-20' },
    ];

    const mockMembers = [
      { id: '1', name: 'John Doe', email: 'john@example.com', balance: 125.40 },
      { id: '2', name: 'Sarah Smith', email: 'sarah@example.com', balance: -85.30 },
      { id: '3', name: 'Mike Johnson', email: 'mike@example.com', balance: -40.10 },
      { id: '4', name: 'Emily Brown', email: 'emily@example.com', balance: 0 },
    ];
    
    setGroup(mockGroup);
    setExpenses(mockExpenses);
    setMembers(mockMembers);
    setLoading(false);
  }, [groupId]);

  const renderExpenseItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.expenseCard}
      onPress={() => navigation.navigate('ExpenseDetail', { expenseId: item.id })}
    >
      <View style={styles.expenseInfo}>
        <Text style={styles.expenseTitle}>{item.title}</Text>
        <Text style={styles.expenseMeta}>Paid by {item.paidBy} · {item.date}</Text>
      </View>
      <Text style={styles.expenseAmount}>${item.amount.toFixed(2)}</Text>
    </TouchableOpacity>
  );

  const renderMemberItem = ({ item }) => (
    <View style={styles.memberCard}>
      <View style={styles.memberInfo}>
        <Text style={styles.memberName}>{item.name}</Text>
        <Text style={styles.memberEmail}>{item.email}</Text>
      </View>
      <Text 
        style={[styles.memberBalance, 
          item.balance > 0 ? styles.positiveBalance : 
          item.balance < 0 ? styles.negativeBalance : styles.neutralBalance
        ]}
      >
        {item.balance > 0 ? '+' : ''}{item.balance.toFixed(2)}
      </Text>
    </View>
  );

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
        <Text style={styles.title}>{group.name}</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('CreateExpense', { groupId })}
        >
          <Ionicons name="add" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.groupInfo}>
        <Text style={styles.description}>{group.description}</Text>
        <Text style={styles.totalExpenses}>Total: ${group.totalExpenses.toFixed(2)}</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'expenses' && styles.activeTab]}
          onPress={() => setActiveTab('expenses')}
        >
          <Text style={[styles.tabText, activeTab === 'expenses' && styles.activeTabText]}>Expenses</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'members' && styles.activeTab]}
          onPress={() => setActiveTab('members')}
        >
          <Text style={[styles.tabText, activeTab === 'members' && styles.activeTabText]}>Members</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'expenses' ? (
        expenses.length > 0 ? (
          <FlatList
            data={expenses}
            renderItem={renderExpenseItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
          />
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="receipt-outline" size={80} color={colors.lightGray} />
            <Text style={styles.emptyStateText}>No expenses yet</Text>
          </View>
        )
      ) : (
        <FlatList
          data={members}
          renderItem={renderMemberItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
        />
      )}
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
  addButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupInfo: {
    padding: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 8,
  },
  totalExpenses: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 16,
    color: colors.textLight,
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  expenseCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  expenseMeta: {
    fontSize: 14,
    color: colors.textLight,
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  memberCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  memberEmail: {
    fontSize: 14,
    color: colors.textLight,
  },
  memberBalance: {
    fontSize: 16,
    fontWeight: '600',
  },
  positiveBalance: {
    color: colors.success,
  },
  negativeBalance: {
    color: colors.danger,
  },
  neutralBalance: {
    color: colors.textLight,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: colors.textLight,
    marginTop: 16,
  },
});

export default GroupDetailScreen;