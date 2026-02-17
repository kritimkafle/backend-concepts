const express = require('express');
const router = express.Router();
const { clerkClient } = require('@clerk/clerk-sdk-node');

/**
 * GET /api/user
 * Get current authenticated user details
 */
router.get('/', async (req, res) => {
  try {
    const userId = req.auth.userId;
    const user = await clerkClient.users.getUser(userId);
    
    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.emailAddresses[0]?.emailAddress,
        firstName: user.firstName,
        lastName: user.lastName,
        imageUrl: user.imageUrl,
        createdAt: user.createdAt,
        publicMetadata: user.publicMetadata,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * PUT /api/user
 * Update current user metadata
 */
router.put('/', async (req, res) => {
  try {
    const userId = req.auth.userId;
    const { firstName, lastName, metadata } = req.body;
    
    const updateData = {};
    if (firstName) updateData.firstName = firstName;
    if (lastName) updateData.lastName = lastName;
    if (metadata) updateData.publicMetadata = metadata;
    
    const user = await clerkClient.users.updateUser(userId, updateData);
    
    res.json({
      success: true,
      message: 'User updated',
      data: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        publicMetadata: user.publicMetadata,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/user/sessions
 * Get user's active sessions
 */
router.get('/sessions', async (req, res) => {
  try {
    const userId = req.auth.userId;
    const sessions = await clerkClient.sessions.getSessionList({ userId });
    
    res.json({
      success: true,
      data: sessions.map(session => ({
        id: session.id,
        status: session.status,
        lastActiveAt: session.lastActiveAt,
        expireAt: session.expireAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
