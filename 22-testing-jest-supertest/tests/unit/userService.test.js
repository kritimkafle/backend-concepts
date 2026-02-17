/**
 * Unit Tests for UserService
 */

const UserService = require('../../src/services/userService');

describe('UserService', () => {
  // Reset data before each test
  beforeEach(() => {
    UserService.reset();
  });
  
  describe('getAll', () => {
    test('should return all users', () => {
      const users = UserService.getAll();
      expect(users).toHaveLength(2);
      expect(Array.isArray(users)).toBe(true);
    });
  });
  
  describe('getById', () => {
    test('should return user by id', () => {
      const user = UserService.getById('1');
      expect(user).toBeDefined();
      expect(user.id).toBe('1');
      expect(user.name).toBe('John Doe');
    });
    
    test('should return null for non-existent id', () => {
      const user = UserService.getById('999');
      expect(user).toBeNull();
    });
  });
  
  describe('getByEmail', () => {
    test('should return user by email', () => {
      const user = UserService.getByEmail('john@example.com');
      expect(user).toBeDefined();
      expect(user.email).toBe('john@example.com');
    });
    
    test('should return null for non-existent email', () => {
      const user = UserService.getByEmail('notfound@example.com');
      expect(user).toBeNull();
    });
  });
  
  describe('create', () => {
    test('should create new user', () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
      };
      
      const user = UserService.create(userData);
      
      expect(user.name).toBe('Test User');
      expect(user.email).toBe('test@example.com');
      expect(user.role).toBe('user'); // Default role
      expect(user.id).toBeDefined();
    });
    
    test('should throw error for missing name', () => {
      expect(() => {
        UserService.create({ email: 'test@example.com' });
      }).toThrow('Name and email are required');
    });
    
    test('should throw error for missing email', () => {
      expect(() => {
        UserService.create({ name: 'Test User' });
      }).toThrow('Name and email are required');
    });
    
    test('should throw error for duplicate email', () => {
      expect(() => {
        UserService.create({
          name: 'Another John',
          email: 'john@example.com',
        });
      }).toThrow('Email already exists');
    });
  });
  
  describe('update', () => {
    test('should update existing user', () => {
      const updated = UserService.update('1', { name: 'Updated Name' });
      
      expect(updated.name).toBe('Updated Name');
      expect(updated.id).toBe('1');
    });
    
    test('should return null for non-existent user', () => {
      const updated = UserService.update('999', { name: 'Test' });
      expect(updated).toBeNull();
    });
  });
  
  describe('delete', () => {
    test('should delete existing user', () => {
      const result = UserService.delete('1');
      expect(result).toBe(true);
      
      const user = UserService.getById('1');
      expect(user).toBeNull();
    });
    
    test('should return false for non-existent user', () => {
      const result = UserService.delete('999');
      expect(result).toBe(false);
    });
  });
});
