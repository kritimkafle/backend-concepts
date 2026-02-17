const express = require('express');
const router = express.Router();
const UserService = require('../services/userService');

/**
 * GET /api/users
 */
router.get('/', (req, res) => {
  const users = UserService.getAll();
  res.json({ success: true, data: users });
});

/**
 * GET /api/users/:id
 */
router.get('/:id', (req, res) => {
  const user = UserService.getById(req.params.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
    });
  }
  
  res.json({ success: true, data: user });
});

/**
 * POST /api/users
 */
router.post('/', (req, res) => {
  try {
    const user = UserService.create(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * PUT /api/users/:id
 */
router.put('/:id', (req, res) => {
  const user = UserService.update(req.params.id, req.body);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
    });
  }
  
  res.json({ success: true, data: user });
});

/**
 * DELETE /api/users/:id
 */
router.delete('/:id', (req, res) => {
  const deleted = UserService.delete(req.params.id);
  
  if (!deleted) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
    });
  }
  
  res.json({ success: true, message: 'User deleted' });
});

module.exports = router;
