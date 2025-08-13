import api from './api';

/**
 * Service for group related API calls
 */
const GroupService = {
  /**
   * Create a new group
   * @param {Object} groupData - Group creation data
   * @param {string} groupData.name - Group name
   * @param {string} groupData.description - Group description (optional)
   * @returns {Promise} - API response
   */
  createGroup: async (groupData) => {
    try {
      const response = await api.post('/groups', groupData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Get all groups for current user
   * @returns {Promise} - API response
   */
  getGroups: async () => {
    try {
      const response = await api.get('/groups');
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Get group by ID
   * @param {string} groupId - Group ID
   * @returns {Promise} - API response
   */
  getGroupById: async (groupId) => {
    try {
      const response = await api.get(`/groups/${groupId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Join a group via invite code
   * @param {string} inviteCode - Group invite code
   * @returns {Promise} - API response
   */
  joinGroup: async (inviteCode) => {
    try {
      const response = await api.post(`/groups/join/${inviteCode}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  }
};

export default GroupService;