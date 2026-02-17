/**
 * User Routes Module
 * 
 * Demonstrates CRUD operations with route parameters
 */

const express = require('express');
const router = express.Router();

// Mock data
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Bob Wilson', email: 'bob@example.com' },
];

/**
 * GET /api/users
 * List all users with optional filtering
 */
router.get('/', (req, res) => {
  const { name, limit } = req.query;
  
  let result = [...users];
  
  // Filter by name (case-insensitive)
  if (name) {
    result = result.filter(user => 
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  
  // Limit results
  if (limit) {
    result = result.slice(0, parseInt(limit, 10));
  }
  
  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

/**
 * GET /api/users/:id
 * Get a single user by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === parseInt(id, 10));
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: `User with ID ${id} not found`,
    });
  }
  
  res.json({
    success: true,
    data: user,
  });
});

/**
 * POST /api/users
 * Create a new user
 */
router.post('/', (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      error: 'Name and email are required',
    });
  }
  
  const newUser = {
    id: users.length + 1,
    name,
    email,
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser,
  });
});

/**
 * PUT /api/users/:id
 * Update an existing user
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  
  const userIndex = users.findIndex(u => u.id === parseInt(id, 10));
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `User with ID ${id} not found`,
    });
  }
  
  users[userIndex] = {
    ...users[userIndex],
    ...(name && { name }),
    ...(email && { email }),
  };
  
  res.json({
    success: true,
    message: 'User updated successfully',
    data: users[userIndex],
  });
});

/**
 * DELETE /api/users/:id
 * Delete a user
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === parseInt(id, 10));
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `User with ID ${id} not found`,
    });
  }
  
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'User deleted successfully',
    data: deletedUser,
  });
});

module.exports = router;
