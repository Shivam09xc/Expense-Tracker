import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../utils/theme';

const CreateExpenseScreen = ({ route, navigation }) => {
  const { groupId } = route.params;
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [members, setMembers] = useState([]);
  const [selectedPayer, setSelectedPayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMembers, setLoadingMembers] = useState(true);

  useEffect(() => {
    // TODO: Fetch group members from API
    // For now, using mock data
    const mockMembers = [
      { id: '1', name: 'John Doe' },
      { id: '2', name: 'Sarah Smith' },
      { id: '3', name: 'Mike Johnson' },
      { id: '4', name: 'Emily Brown' },
    ];
    
    setMembers(mockMembers);
    setSelectedPayer(mockMembers[0].id); // Default to first member
    setLoadingMembers(false);
  }, [groupId]);

  const handleCreateExpense = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter an expense title');
      return;
    }

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (!selectedPayer) {
      Alert.alert('Error', 'Please select who paid for this expense');
      return;
    }

    setLoading(true);

    try {
      // TODO: Implement API call to create expense
      // For now, simulate API call with timeout
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate back to group detail screen after successful creation
      navigation.navigate('GroupDetail', { groupId });
    } catch (error) {
      Alert.alert('Error', 'Failed to create expense. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Add Expense</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.form}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="What was this expense for?"
          placeholderTextColor={colors.textLight}
        />

        <Text style={styles.label}>Amount</Text>
        <View style={styles.amountInputContainer}>
          <Text style={styles.currencySymbol}>$</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            placeholderTextColor={colors.textLight}
            keyboardType="decimal-pad"
          />
        </View>

        <Text style={styles.label}>Description (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Add details about this expense"
          placeholderTextColor={colors.textLight}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <Text style={styles.label}>Paid by</Text>
        {loadingMembers ? (
          <Text style={styles.loadingText}>Loading members...</Text>
        ) : (
          <View style={styles.membersList}>
            {members.map(member => (
              <TouchableOpacity
                key={member.id}
                style={[styles.memberItem, selectedPayer === member.id && styles.selectedMemberItem]}
                onPress={() => setSelectedPayer(member.id)}
              >
                <Text 
                  style={[styles.memberName, selectedPayer === member.id && styles.selectedMemberName]}
                >
                  {member.name}
                </Text>
                {selectedPayer === member.id && (
                  <Ionicons name="checkmark-circle" size={20} color={colors.white} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        <TouchableOpacity 
          style={[styles.createButton, 
            (!title.trim() || !amount || isNaN(parseFloat(amount)) || 
            parseFloat(amount) <= 0 || !selectedPayer || loading) && styles.disabledButton
          ]}
          onPress={handleCreateExpense}
          disabled={!title.trim() || !amount || isNaN(parseFloat(amount)) || 
            parseFloat(amount) <= 0 || !selectedPayer || loading}
        >
          <Text style={styles.createButtonText}>
            {loading ? 'Creating...' : 'Add Expense'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  placeholder: {
    width: 40,
  },
  form: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
  },
  currencySymbol: {
    fontSize: 18,
    color: colors.text,
    marginRight: 4,
  },
  amountInput: {
    flex: 1,
    padding: 12,
    fontSize: 18,
    color: colors.text,
  },
  textArea: {
    height: 120,
    paddingTop: 12,
  },
  loadingText: {
    fontSize: 16,
    color: colors.textLight,
    padding: 12,
  },
  membersList: {
    marginTop: 8,
  },
  memberItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 8,
  },
  selectedMemberItem: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  memberName: {
    fontSize: 16,
    color: colors.text,
  },
  selectedMemberName: {
    color: colors.white,
    fontWeight: '600',
  },
  createButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  createButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    backgroundColor: colors.lightGray,
  },
});

export default CreateExpenseScreen;