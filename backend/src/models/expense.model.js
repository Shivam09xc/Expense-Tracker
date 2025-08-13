const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  paidBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  splitBetween: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    amount: {
      type: Number,
      default: 0
    }
  }],
  date: {
    type: Date,
    default: Date.now
  },
  category: {
    type: String,
    enum: ['Food', 'Transportation', 'Housing', 'Entertainment', 'Utilities', 'Other'],
    default: 'Other'
  }
}, {
  timestamps: true
});

// Calculate split amounts before saving
expenseSchema.pre('save', async function(next) {
  const expense = this;
  
  try {
    // If this is a new expense or the amount has been modified
    if (expense.isNew || expense.isModified('amount') || expense.isModified('splitBetween')) {
      // If splitBetween is empty or not specified, split equally among all group members
      if (!expense.splitBetween || expense.splitBetween.length === 0) {
        // Get the group to find all members
        const Group = mongoose.model('Group');
        const group = await Group.findById(expense.group);
        
        if (!group) {
          return next(new Error('Group not found'));
        }
        
        const memberCount = group.members.length;
        const splitAmount = expense.amount / memberCount;
        
        // Create split entries for each member
        expense.splitBetween = group.members.map(memberId => ({
          user: memberId,
          amount: splitAmount
        }));
        
        // Update group's total expenses
        group.totalExpenses += expense.amount;
        await group.save();
      }
    }
    
    next();
  } catch (error) {
    next(error);
  }
});

const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;