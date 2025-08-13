import api from './api';

/**
 * Service for expense related API calls
 */
const ExpenseService = {
  /**
   * Create a new expense
   * @param {Object} expenseData - Expense creation data
   * @param {string} expenseData.title - Expense title
   * @param {number} expenseData.amount - Expense amount
   * @param {string} expenseData.description - Expense description (optional)
   * @param {string} expenseData.groupId - Group ID
   * @param {string} expenseData.category - Expense category (optional)
   * @param {Array} expenseData.splitBetween - Custom split data (optional)
   * @returns {Promise} - API response
   */
  createExpense: async (expenseData) => {
    try {
      const response = await api.post('/expenses', expenseData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Get all expenses for a group
   * @param {string} groupId - Group ID
   * @returns {Promise} - API response
   */
  getExpensesByGroup: async (groupId) => {
    try {
      const response = await api.get(`/expenses/${groupId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Get expense by ID
   * @param {string} expenseId - Expense ID
   * @returns {Promise} - API response
   */
  getExpenseById: async (expenseId) => {
    try {
      const response = await api.get(`/expenses/detail/${expenseId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  }
};

export default ExpenseService;