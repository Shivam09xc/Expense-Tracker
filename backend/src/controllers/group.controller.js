const Group = require('../models/group.model');
const User = require('../models/user.model');

/**
 * Create a new group
 * @route POST /api/groups
 */
const createGroup = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    // Create new group
    const group = new Group({
      name,
      description,
      creator: req.user._id
    });
    
    await group.save();
    
    // Add group to user's groups
    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { groups: group._id } }
    );
    
    // Generate invite link
    const inviteLink = `${process.env.APP_URL}/api/groups/join/${group.inviteCode}`;
    
    res.status(201).json({
      success: true,
      message: 'Group created successfully',
      data: {
        group,
        inviteLink
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create group',
      error: error.message
    });
  }
};

/**
 * Get all groups for current user
 * @route GET /api/groups
 */
const getGroups = async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user._id })
      .populate('creator', 'name email')
      .populate('members', 'name email')
      .select('-expenses');
    
    res.status(200).json({
      success: true,
      data: {
        groups
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch groups',
      error: error.message
    });
  }
};

/**
 * Get group by ID
 * @route GET /api/groups/:id
 */
const getGroupById = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('creator', 'name email')
      .populate('members', 'name email')
      .populate({
        path: 'expenses',
        populate: {
          path: 'paidBy',
          select: 'name email'
        }
      });
    
    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found'
      });
    }
    
    // Check if user is a member of the group
    if (!group.members.some(member => member._id.toString() === req.user._id.toString())) {
      return res.status(403).json({
        success: false,
        message: 'You are not a member of this group'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        group
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch group',
      error: error.message
    });
  }
};

/**
 * Join a group via invite code
 * @route POST /api/groups/join/:inviteCode
 */
const joinGroup = async (req, res) => {
  try {
    const { inviteCode } = req.params;
    
    // Find group by invite code
    const group = await Group.findOne({ inviteCode });
    
    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Invalid invite code'
      });
    }
    
    // Check if user is already a member
    if (group.members.includes(req.user._id)) {
      return res.status(400).json({
        success: false,
        message: 'You are already a member of this group'
      });
    }
    
    // Add user to group members
    group.members.push(req.user._id);
    await group.save();
    
    // Add group to user's groups
    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { groups: group._id } }
    );
    
    res.status(200).json({
      success: true,
      message: 'Joined group successfully',
      data: {
        group
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to join group',
      error: error.message
    });
  }
};

module.exports = {
  createGroup,
  getGroups,
  getGroupById,
  joinGroup
};