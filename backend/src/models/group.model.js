const mongoose = require('mongoose');
const crypto = require('crypto');

const groupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  inviteCode: {
    type: String,
    unique: true,
    default: () => crypto.randomBytes(6).toString('hex')
  },
  expenses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Expense'
  }],
  totalExpenses: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Add creator to members array before saving
groupSchema.pre('save', function(next) {
  const group = this;
  
  // If this is a new group, add creator to members
  if (group.isNew && group.creator && !group.members.includes(group.creator)) {
    group.members.push(group.creator);
  }
  
  next();
});

const Group = mongoose.model('Group', groupSchema);

module.exports = Group;