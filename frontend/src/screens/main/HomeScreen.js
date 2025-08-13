import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../navigation/AuthContext';
import ExpenseService from '../../services/expense.service';
import GroupService from '../../services/group.service';
import ExpenseItem from '../../components/ExpenseItem';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import { colors, typography, spacing, borderRadius, shadows } from '../../utils/theme';
import { formatCurrency } from '../../utils/formatters';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [groups, setGroups] = useState([]);
  const [recentExpenses, setRecentExpenses] = useState([]);
  const [error, setError] = useState(null);
  
  // Fetch user's groups and recent expenses
  const fetchData = async () => {
    try {
      setError(null);
      
      // Fetch user's groups
      const groupsResponse = await GroupService.getGroups();
      setGroups(groupsResponse.groups || []);
      
      // Fetch recent expenses from all groups
      const allExpenses = [];
      
      for (const group of groupsResponse.groups || []) {
        try {
          const expensesResponse = await ExpenseService.getExpensesByGroup(group._id);
          if (expensesResponse.expenses && expensesResponse.expenses.length > 0) {
            // Add group info to each expense
            const expensesWithGroup = expensesResponse.expenses.map(expense => ({
              ...expense,
              group: {
                _id: group._id,
                name: group.name,
              },
            }));
            
            allExpenses.push(...expensesWithGroup);
          }
        } catch (err) {
          console.error(`Error fetching expenses for group ${group._id}:`, err);
        }
      }
      
      // Sort expenses by date (newest first) and take the 10 most recent
      const sortedExpenses = allExpenses.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      ).slice(0, 10);
      
      setRecentExpenses(sortedExpenses);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load data. Please try again.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };
  
  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, []);
  
  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchData();
  };
  
  // Navigate to expense details
  const handleExpensePress = (expense) => {
    navigation.navigate('ExpenseDetail', { expenseId: expense._id });
  };
  
  // Navigate to create group screen
  const handleCreateGroup = () => {
    navigation.navigate('Groups', { screen: 'CreateGroup' });
  };
  
  // Navigate to join group screen
  const handleJoinGroup = () => {
    navigation.navigate('Groups', { screen: 'JoinGroup' });
  };
  
  // Calculate total balance across all groups
  const calculateTotalBalance = () => {
    let totalOwed = 0;
    let totalOwing = 0;
    
    groups.forEach(group => {
      if (group.balances) {
        const userBalance = group.balances.find(balance => balance.userId === user._id);
        if (userBalance) {
          if (userBalance.amount > 0) {
            totalOwed += userBalance.amount;
          } else {
            totalOwing += Math.abs(userBalance.amount);
          }
        }
      }
    });
    
    return { totalOwed, totalOwing };
  };
  
  const { totalOwed, totalOwing } = calculateTotalBalance();
  
  if (isLoading) {
    return <Loading fullScreen message="Loading your dashboard..." />;
  }
  
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <LinearGradient
        colors={colors.gradients.primary}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'User'}</Text>
          <Text style={styles.appName}>SplitShare</Text>
        </View>
      </LinearGradient>
      
      <View style={styles.content}>
        {/* Balance Cards */}
        <View style={styles.balanceContainer}>
          <View style={[styles.balanceCard, styles.owedCard]}>
            <Text style={styles.balanceLabel}>You are owed</Text>
            <Text style={styles.balanceAmount}>{formatCurrency(totalOwed)}</Text>
          </View>
          
          <View style={[styles.balanceCard, styles.owingCard]}>
            <Text style={styles.balanceLabel}>You owe</Text>
            <Text style={styles.balanceAmount}>{formatCurrency(totalOwing)}</Text>
          </View>
        </View>
        
        {/* Group Actions */}
        {groups.length === 0 ? (
          <View style={styles.noGroupsContainer}>
            <EmptyState
              title="No Groups Yet"
              message="Create or join a group to start tracking expenses"
              buttonText="Create Group"
              onButtonPress={handleCreateGroup}
            />
            
            <Button 
              title="Join Existing Group"
              onPress={handleJoinGroup}
              variant="outline"
              style={styles.joinGroupButton}
            />
          </View>
        ) : (
          <FlatList
            data={recentExpenses}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <ExpenseItem 
                expense={item} 
                onPress={() => handleExpensePress(item)}
                showGroup
              />
            )}
            ListHeaderComponent={
              <View>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Recent Expenses</Text>
                </View>
                
                {error && (
                  <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                )}
              </View>
            }
            ListEmptyComponent={
              <EmptyState
                title="No Expenses Yet"
                message="Create an expense in one of your groups to get started"
              />
            }
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                colors={[colors.primary]}
                tintColor={colors.primary}
              />
            }
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 180,
    paddingTop: 50,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flex: 1,
    justifyContent: 'center',
  },
  greeting: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    color: 'white',
    opacity: 0.9,
  },
  appName: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 28,
    color: 'white',
    marginTop: spacing.xs,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
  },
  balanceContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginTop: -30,
  },
  balanceCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginHorizontal: spacing.xs,
    ...shadows.medium,
  },
  owedCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
  },
  owingCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
  },
  balanceLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  balanceAmount: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.fontSize.lg,
    color: colors.text,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.fontSize.lg,
    color: colors.text,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  noGroupsContainer: {
    flex: 1,
    paddingTop: 80,
  },
  joinGroupButton: {
    marginHorizontal: spacing.xl,
    marginTop: -spacing.md,
  },
  errorContainer: {
    backgroundColor: `${colors.error}20`,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  errorText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.error,
  },
});

export default HomeScreen;