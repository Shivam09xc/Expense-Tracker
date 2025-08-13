const Expense = require('../models/expense.model');
const Group = require('../models/group.model');

/**
 * Create a new expense
 * @route POST /api/expenses
 */
const createExpense = async (req, res) => {
  try {
    const { title, amount, description, groupId, category, splitBetween } = req.body;
    
    // Check if group exists and user is a member
    const group = await Group.findById(groupId);
    
    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found'
      });
    }
    
    if (!group.members.includes(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'You are not a member of this group'
      });
    }
    
    // Create new expense
    const expense = new Expense({
      title,
      amount,
      description,
      paidBy: req.user._id,
      group: groupId,
      category,
      splitBetween
    });
    
    await expense.save();
    
    // Add expense to group
    group.expenses.push(expense._id);
    group.totalExpenses += parseFloat(amount);
    await group.save();
    
    // Populate expense with user details
    await expense.populate('paidBy', 'name email');
    await expense.populate('splitBetween.user', 'name email');
    
    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: {
        expense
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to add expense',
      error: error.message
    });
  }
};

/**
 * Get all expenses for a group
 * @route GET /api/expenses/:groupId
 */
const getExpensesByGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    
    // Check if group exists and user is a member
    const group = await Group.findById(groupId);
    
    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found'
      });
    }
    
    if (!group.members.includes(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'You are not a member of this group'
      });
    }
    
    // Get all expenses for the group
    const expenses = await Expense.find({ group: groupId })
      .populate('paidBy', 'name email')
      .populate('splitBetween.user', 'name email')
      .sort({ date: -1 });
    
    // Calculate total expenses and per-user share
    const totalExpenses = expenses.reduce((total, expense) => total + expense.amount, 0);
    
    // Calculate what each user owes or is owed
    const members = group.members;
    const balances = {};
    
    // Initialize balances for all members
    members.forEach(memberId => {
      balances[memberId.toString()] = {
        paid: 0,
        owes: 0,
        balance: 0
      };
    });
    
    // Calculate paid and owed amounts
    expenses.forEach(expense => {
      const payerId = expense.paidBy._id.toString();
      
      // Add to payer's paid amount
      balances[payerId].paid += expense.amount;
      
      // Add to each member's owed amount based on split
      expense.splitBetween.forEach(split => {
        const userId = split.user._id.toString();
        balances[userId].owes += split.amount;
      });
    });
    
    // Calculate final balance for each member
    Object.keys(balances).forEach(userId => {
      balances[userId].balance = balances[userId].paid - balances[userId].owes;
    });
    
    res.status(200).json({
      success: true,
      data: {
        expenses,
        totalExpenses,
        balances
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expenses',
      error: error.message
    });
  }
};

/**
 * Get expense by ID
 * @route GET /api/expenses/detail/:id
 */
const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id)
      .populate('paidBy', 'name email')
      .populate('group', 'name')
      .populate('splitBetween.user', 'name email');
    
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }
    
    // Check if user is a member of the group
    const group = await Group.findById(expense.group._id);
    
    if (!group.members.includes(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view this expense'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        expense
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expense',
      error: error.message
    });
  }
};

module.exports = {
  createExpense,
  getExpensesByGroup,
  getExpenseById
};