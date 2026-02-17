require('dotenv').config();
const express = require('express');
const { v4: uuidv4 } = require('uuid');
const AuditLogService = require('./services/auditLogService');

const app = express();
app.use(express.json());

const auditLog = new AuditLogService();

// Sample data
const users = new Map([
  ['user1', { id: 'user1', name: 'John Doe', email: 'john@example.com', role: 'admin' }],
  ['user2', { id: 'user2', name: 'Jane Smith', email: 'jane@example.com', role: 'user' }],
]);

// Middleware to extract request context
app.use((req, res, next) => {
  req.requestId = uuidv4();
  req.actor = {
    id: req.headers['x-user-id'] || 'anonymous',
    type: 'user',
    email: req.headers['x-user-email'],
  };
  next();
});

// Audit middleware for all requests
app.use((req, res, next) => {
  const originalSend = res.send;
  const startTime = Date.now();

  res.send = function(body) {
    const duration = Date.now() - startTime;
    
    // Log API access (skip health checks and audit queries)
    if (!req.path.startsWith('/audit') && req.path !== '/health') {
      auditLog.log({
        action: 'api.access',
        actor: req.actor,
        metadata: {
          method: req.method,
          path: req.path,
          statusCode: res.statusCode,
          duration: `${duration}ms`,
          ip: req.ip,
          userAgent: req.headers['user-agent'],
          requestId: req.requestId,
        },
      });
    }

    originalSend.call(this, body);
  };

  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'Audit Logging Demo',
    headers: {
      'X-User-Id': 'User ID for audit trail',
      'X-User-Email': 'User email for audit trail',
    },
    endpoints: {
      'GET /audit/logs': 'View audit logs (with filters)',
      'GET /audit/logs/:entityType/:entityId': 'Get entity history',
      'GET /audit/actor/:actorId': 'Get actor activity',
      'GET /users': 'List users',
      'POST /users': 'Create user (audited)',
      'PUT /users/:id': 'Update user (audited with changes)',
      'DELETE /users/:id': 'Delete user (audited)',
    },
  });
});

// Get audit logs
app.get('/audit/logs', (req, res) => {
  const filters = {
    action: req.query.action,
    actorId: req.query.actorId,
    targetType: req.query.targetType,
    targetId: req.query.targetId,
    startDate: req.query.startDate,
    endDate: req.query.endDate,
    page: parseInt(req.query.page) || 1,
    limit: parseInt(req.query.limit) || 20,
  };

  const result = auditLog.getLogs(filters);
  res.json(result);
});

// Get entity history
app.get('/audit/logs/:entityType/:entityId', (req, res) => {
  const { entityType, entityId } = req.params;
  const history = auditLog.getEntityHistory(entityType, entityId);
  res.json({ entityType, entityId, history, count: history.length });
});

// Get actor activity
app.get('/audit/actor/:actorId', (req, res) => {
  const { actorId } = req.params;
  const activity = auditLog.getActorActivity(actorId);
  res.json({ actorId, activity, count: activity.length });
});

// List users
app.get('/users', (req, res) => {
  res.json({ users: Array.from(users.values()) });
});

// Create user
app.post('/users', (req, res) => {
  const { name, email, role = 'user' } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email required' });
  }

  const id = uuidv4();
  const user = { id, name, email, role, createdAt: new Date().toISOString() };
  users.set(id, user);

  // Audit log
  auditLog.log({
    action: 'user.created',
    actor: req.actor,
    target: { type: 'user', id },
    changes: { after: user },
    metadata: { ip: req.ip, requestId: req.requestId },
  });

  res.status(201).json({ user });
});

// Update user
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const existingUser = users.get(id);

  if (!existingUser) {
    return res.status(404).json({ error: 'User not found' });
  }

  const before = { ...existingUser };
  const updatedUser = { ...existingUser, ...req.body, updatedAt: new Date().toISOString() };
  users.set(id, updatedUser);

  // Audit log with before/after
  auditLog.log({
    action: 'user.updated',
    actor: req.actor,
    target: { type: 'user', id },
    changes: { before, after: updatedUser },
    metadata: { ip: req.ip, requestId: req.requestId },
  });

  res.json({ user: updatedUser });
});

// Delete user
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  const existingUser = users.get(id);

  if (!existingUser) {
    return res.status(404).json({ error: 'User not found' });
  }

  users.delete(id);

  // Audit log
  auditLog.log({
    action: 'user.deleted',
    actor: req.actor,
    target: { type: 'user', id },
    changes: { before: existingUser },
    metadata: { ip: req.ip, requestId: req.requestId },
  });

  res.json({ message: 'User deleted' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
