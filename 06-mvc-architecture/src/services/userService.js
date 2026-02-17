/**
 * User Service
 * 
 * Contains business logic for user operations.
 * Services are the bridge between controllers and models.
 */

const User = require('../models/User');
const { NotFoundError, ConflictError, ValidationError } = require('../utils/errors');

class UserService {
  /**
   * Get all users with optional filtering
   */
  async findAll(filters = {}) {
    let users = User.findAll();
    
    // Apply filters
    if (filters.role) {
      users = users.filter(u => u.role === filters.role);
    }
    
    if (filters.search) {
      const search = filters.search.toLowerCase();
      users = users.filter(u => 
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search)
      );
    }
    
    return users;
  }

  /**
   * Get a single user by ID
   */
  async findById(id) {
    const user = User.findById(id);
    
    if (!user) {
      throw new NotFoundError(`User with ID ${id} not found`);
    }
    
    return user;
  }

  /**
   * Create a new user
   */
  async create(userData) {
    // Validate email uniqueness
    const existingUser = User.findByEmail(userData.email);
    if (existingUser) {
      throw new ConflictError('Email already exists');
    }
    
    // Validate required fields
    if (!userData.name || !userData.email) {
      throw new ValidationError('Name and email are required');
    }
    
    // Create user
    const user = User.create(userData);
    return user;
  }

  /**
   * Update an existing user
   */
  async update(id, userData) {
    // Check if user exists
    await this.findById(id);
    
    // Check email uniqueness if changing email
    if (userData.email) {
      const existingUser = User.findByEmail(userData.email);
      if (existingUser && existingUser.id !== id) {
        throw new ConflictError('Email already exists');
      }
    }
    
    const updated = User.update(id, userData);
    return updated;
  }

  /**
   * Delete a user
   */
  async delete(id) {
    // Check if user exists
    await this.findById(id);
    
    const deleted = User.delete(id);
    return deleted;
  }
}

module.exports = new UserService();
