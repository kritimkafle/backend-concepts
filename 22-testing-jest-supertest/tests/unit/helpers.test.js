/**
 * Unit Tests for Utility Functions
 */

const utils = require('../../src/utils/helpers');

describe('Utils - Helpers', () => {
  describe('isValidEmail', () => {
    test('should return true for valid email', () => {
      expect(utils.isValidEmail('test@example.com')).toBe(true);
      expect(utils.isValidEmail('user.name@domain.co')).toBe(true);
    });
    
    test('should return false for invalid email', () => {
      expect(utils.isValidEmail('invalid')).toBe(false);
      expect(utils.isValidEmail('test@')).toBe(false);
      expect(utils.isValidEmail('@example.com')).toBe(false);
      expect(utils.isValidEmail('')).toBe(false);
    });
  });
  
  describe('capitalize', () => {
    test('should capitalize first letter', () => {
      expect(utils.capitalize('hello')).toBe('Hello');
      expect(utils.capitalize('WORLD')).toBe('World');
    });
    
    test('should handle empty string', () => {
      expect(utils.capitalize('')).toBe('');
      expect(utils.capitalize(null)).toBe('');
    });
  });
  
  describe('paginate', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    
    test('should return correct page', () => {
      const result = utils.paginate(items, 1, 3);
      expect(result.data).toEqual([1, 2, 3]);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.totalPages).toBe(4);
    });
    
    test('should indicate hasNext and hasPrev', () => {
      const page1 = utils.paginate(items, 1, 3);
      expect(page1.pagination.hasNext).toBe(true);
      expect(page1.pagination.hasPrev).toBe(false);
      
      const page2 = utils.paginate(items, 2, 3);
      expect(page2.pagination.hasNext).toBe(true);
      expect(page2.pagination.hasPrev).toBe(true);
    });
  });
  
  describe('generateId', () => {
    test('should generate id of specified length', () => {
      expect(utils.generateId(8)).toHaveLength(8);
      expect(utils.generateId(16)).toHaveLength(16);
    });
    
    test('should generate unique ids', () => {
      const id1 = utils.generateId();
      const id2 = utils.generateId();
      expect(id1).not.toBe(id2);
    });
  });
  
  describe('deepClone', () => {
    test('should create deep copy', () => {
      const original = { a: 1, b: { c: 2 } };
      const clone = utils.deepClone(original);
      
      clone.b.c = 999;
      expect(original.b.c).toBe(2);
    });
  });
  
  describe('calculateAge', () => {
    test('should calculate correct age', () => {
      const today = new Date();
      const birthYear = today.getFullYear() - 25;
      const birthdate = `${birthYear}-01-01`;
      
      const age = utils.calculateAge(birthdate);
      expect(age).toBeWithinRange(24, 25);
    });
  });
});
