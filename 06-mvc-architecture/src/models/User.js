/**
 * User Model
 * 
 * Defines the data structure and provides data access methods.
 * In a real application, this would connect to a database.
 */

const { v4: uuidv4 } = require('uuid');

// In-memory storage (replace with database in production)
let users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', createdAt: new Date() },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', createdAt: new Date() },
];

class User {
  constructor(data) {
    this.id = data.id || uuidv4();
    this.name = data.name;
    this.email = data.email;
    this.role = data.role || 'user';
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = new Date();
  }

  // Static methods for data access
  static findAll() {
    return [...users];
  }

  static findById(id) {
    return users.find(user => user.id === id);
  }

  static findByEmail(email) {
    return users.find(user => user.email === email);
  }

  static create(data) {
    const user = new User(data);
    users.push(user);
    return user;
  }

  static update(id, data) {
    const index = users.findIndex(user => user.id === id);
    if (index === -1) return null;
    
    users[index] = {
      ...users[index],
      ...data,
      id: users[index].id, // Preserve ID
      updatedAt: new Date(),
    };
    return users[index];
  }

  static delete(id) {
    const index = users.findIndex(user => user.id === id);
    if (index === -1) return null;
    
    const deleted = users.splice(index, 1)[0];
    return deleted;
  }
}

module.exports = User;
