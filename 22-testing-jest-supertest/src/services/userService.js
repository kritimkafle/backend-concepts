/**
 * User Service
 * 
 * Business logic for user operations
 */

// Mock database
let users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
];

const UserService = {
  /**
   * Get all users
   */
  getAll() {
    return users;
  },
  
  /**
   * Get user by ID
   */
  getById(id) {
    return users.find(u => u.id === id) || null;
  },
  
  /**
   * Get user by email
   */
  getByEmail(email) {
    return users.find(u => u.email === email) || null;
  },
  
  /**
   * Create new user
   */
  create(userData) {
    if (!userData.name || !userData.email) {
      throw new Error('Name and email are required');
    }
    
    if (this.getByEmail(userData.email)) {
      throw new Error('Email already exists');
    }
    
    const newUser = {
      id: String(users.length + 1),
      name: userData.name,
      email: userData.email,
      role: userData.role || 'user',
    };
    
    users.push(newUser);
    return newUser;
  },
  
  /**
   * Update user
   */
  update(id, userData) {
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
      return null;
    }
    
    users[index] = { ...users[index], ...userData, id };
    return users[index];
  },
  
  /**
   * Delete user
   */
  delete(id) {
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
      return false;
    }
    
    users.splice(index, 1);
    return true;
  },
  
  /**
   * Reset users (for testing)
   */
  reset() {
    users = [
      { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin' },
      { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
    ];
  },
};

module.exports = UserService;
