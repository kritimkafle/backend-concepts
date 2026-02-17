/**
 * Integration Tests for User API
 */

const request = require('supertest');
const app = require('../../src/app');
const UserService = require('../../src/services/userService');

describe('User API', () => {
  // Reset data before each test
  beforeEach(() => {
    UserService.reset();
  });
  
  describe('GET /api/users', () => {
    test('should return all users', async () => {
      const res = await request(app)
        .get('/api/users')
        .expect('Content-Type', /json/)
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(2);
    });
  });
  
  describe('GET /api/users/:id', () => {
    test('should return user by id', async () => {
      const res = await request(app)
        .get('/api/users/1')
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe('1');
      expect(res.body.data.name).toBe('John Doe');
    });
    
    test('should return 404 for non-existent user', async () => {
      const res = await request(app)
        .get('/api/users/999')
        .expect(404);
      
      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe('User not found');
    });
  });
  
  describe('POST /api/users', () => {
    test('should create new user', async () => {
      const userData = {
        name: 'New User',
        email: 'newuser@example.com',
      };
      
      const res = await request(app)
        .post('/api/users')
        .send(userData)
        .expect('Content-Type', /json/)
        .expect(201);
      
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('New User');
      expect(res.body.data.email).toBe('newuser@example.com');
    });
    
    test('should return 400 for missing required fields', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({ name: 'Only Name' })
        .expect(400);
      
      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe('Name and email are required');
    });
    
    test('should return 400 for duplicate email', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({
          name: 'Another User',
          email: 'john@example.com', // Already exists
        })
        .expect(400);
      
      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe('Email already exists');
    });
  });
  
  describe('PUT /api/users/:id', () => {
    test('should update existing user', async () => {
      const res = await request(app)
        .put('/api/users/1')
        .send({ name: 'Updated Name' })
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('Updated Name');
    });
    
    test('should return 404 for non-existent user', async () => {
      const res = await request(app)
        .put('/api/users/999')
        .send({ name: 'Test' })
        .expect(404);
      
      expect(res.body.success).toBe(false);
    });
  });
  
  describe('DELETE /api/users/:id', () => {
    test('should delete existing user', async () => {
      const res = await request(app)
        .delete('/api/users/1')
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('User deleted');
      
      // Verify deletion
      const getRes = await request(app)
        .get('/api/users/1')
        .expect(404);
    });
    
    test('should return 404 for non-existent user', async () => {
      const res = await request(app)
        .delete('/api/users/999')
        .expect(404);
      
      expect(res.body.success).toBe(false);
    });
  });
});

describe('Health Check', () => {
  test('GET /health should return ok', async () => {
    const res = await request(app)
      .get('/health')
      .expect(200);
    
    expect(res.body.status).toBe('ok');
    expect(res.body.timestamp).toBeDefined();
  });
});

describe('404 Handler', () => {
  test('should return 404 for unknown routes', async () => {
    const res = await request(app)
      .get('/unknown/route')
      .expect(404);
    
    expect(res.body.success).toBe(false);
    expect(res.body.error).toBe('Not found');
  });
});
