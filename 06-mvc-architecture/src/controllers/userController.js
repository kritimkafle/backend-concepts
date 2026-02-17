/**
 * User Controller
 * 
 * Handles HTTP requests related to users.
 * Controllers should be thin - business logic belongs in services.
 */

const userService = require('../services/userService');
const asyncHandler = require('../utils/asyncHandler');

/**
 * GET /api/users
 * Get all users
 */
exports.getUsers = asyncHandler(async (req, res) => {
  const { role, search } = req.query;
  const users = await userService.findAll({ role, search });
  
  res.json({
    success: true,
    count: users.length,
    data: users,
  });
});

/**
 * GET /api/users/:id
 * Get a single user
 */
exports.getUser = asyncHandler(async (req, res) => {
  const user = await userService.findById(req.params.id);
  
  res.json({
    success: true,
    data: user,
  });
});

/**
 * POST /api/users
 * Create a new user
 */
exports.createUser = asyncHandler(async (req, res) => {
  const user = await userService.create(req.body);
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: user,
  });
});

/**
 * PUT /api/users/:id
 * Update a user
 */
exports.updateUser = asyncHandler(async (req, res) => {
  const user = await userService.update(req.params.id, req.body);
  
  res.json({
    success: true,
    message: 'User updated successfully',
    data: user,
  });
});

/**
 * DELETE /api/users/:id
 * Delete a user
 */
exports.deleteUser = asyncHandler(async (req, res) => {
  await userService.delete(req.params.id);
  
  res.json({
    success: true,
    message: 'User deleted successfully',
  });
});
