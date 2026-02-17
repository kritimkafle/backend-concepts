require('dotenv').config();
const express = require('express');
const Container = require('./container');
const UserRepository = require('./repositories/userRepository');
const UserService = require('./services/userService');
const Logger = require('./services/logger');

// Create and configure container
const container = new Container();

// Register services (singleton = true means same instance reused)
container.register('logger', () => new Logger('API'), true);
container.register('userRepository', () => new UserRepository(), true);
container.register('userService', (c) => new UserService(
  c.resolve('userRepository'),
  c.resolve('logger')
), true);

// Create Express app
const app = express();
app.use(express.json());

// Inject container into request
app.use((req, res, next) => {
  req.container = container;
  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'Dependency Injection Demo',
    benefits: [
      'Loose coupling between components',
      'Easy to test (mock dependencies)',
      'Easy to swap implementations',
      'Centralized dependency management',
    ],
    endpoints: {
      'GET /users': 'List all users',
      'GET /users/:id': 'Get user by ID',
      'POST /users': 'Create user { name, email }',
      'PUT /users/:id': 'Update user',
      'DELETE /users/:id': 'Delete user',
    },
  });
});

// Routes using injected services
app.get('/users', (req, res) => {
  const userService = req.container.resolve('userService');
  const users = userService.getAllUsers();
  res.json({ users });
});

app.get('/users/:id', (req, res) => {
  try {
    const userService = req.container.resolve('userService');
    const user = userService.getUserById(parseInt(req.params.id));
    res.json({ user });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

app.post('/users', (req, res) => {
  try {
    const userService = req.container.resolve('userService');
    const user = userService.createUser(req.body);
    res.status(201).json({ user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/users/:id', (req, res) => {
  try {
    const userService = req.container.resolve('userService');
    const user = userService.updateUser(parseInt(req.params.id), req.body);
    res.json({ user });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

app.delete('/users/:id', (req, res) => {
  try {
    const userService = req.container.resolve('userService');
    userService.deleteUser(parseInt(req.params.id));
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  const logger = container.resolve('logger');
  logger.log(`Server running on http://localhost:${PORT}`);
});
