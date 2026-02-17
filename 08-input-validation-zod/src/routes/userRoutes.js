const express = require('express');
const router = express.Router();
const { validate } = require('../middleware/validate');
const { createUserSchema, updateUserSchema, getUserSchema } = require('../schemas/userSchemas');

// Mock user store
let users = [];

/**
 * POST /api/users
 * Create a new user with validation
 */
router.post('/', validate(createUserSchema), (req, res) => {
  const { name, email, age, role, profile } = req.body;
  
  const newUser = {
    id: require('crypto').randomUUID(),
    name,
    email,
    age,
    role,
    profile,
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser,
  });
});

/**
 * GET /api/users/:id
 * Get a user by ID (validates UUID format)
 */
router.get('/:id', validate(getUserSchema), (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
    });
  }
  
  res.json({
    success: true,
    data: user,
  });
});

/**
 * PUT /api/users/:id
 * Update a user with validation
 */
router.put('/:id', validate(updateUserSchema), (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
    });
  }
  
  users[index] = {
    ...users[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  
  res.json({
    success: true,
    message: 'User updated successfully',
    data: users[index],
  });
});

/**
 * GET /api/users
 * List all users
 */
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: users.length,
    data: users,
  });
});

module.exports = router;
