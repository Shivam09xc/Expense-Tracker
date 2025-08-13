const express = require('express');
const { createExpense, getExpensesByGroup, getExpenseById } = require('../controllers/expense.controller');
const { authenticate } = require('../middleware/auth.middleware');

const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticate);

// Create a new expense
router.post('/', createExpense);

// Get all expenses for a group
router.get('/:groupId', getExpensesByGroup);

// Get expense by ID
router.get('/detail/:id', getExpenseById);

module.exports = router;