const express = require('express');
const { createGroup, getGroups, getGroupById, joinGroup } = require('../controllers/group.controller');
const { authenticate } = require('../middleware/auth.middleware');

const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticate);

// Create a new group
router.post('/', createGroup);

// Get all groups for current user
router.get('/', getGroups);

// Get group by ID
router.get('/:id', getGroupById);

// Join a group via invite code
router.post('/join/:inviteCode', joinGroup);

module.exports = router;