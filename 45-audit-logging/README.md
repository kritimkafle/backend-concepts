# 45 - Audit Logging

## 🎯 What This Template Does

This template demonstrates audit logging for tracking user actions, data changes, and system events for compliance, debugging, and security.

## 📚 When To Use It

- Compliance requirements (GDPR, HIPAA, SOX)
- Security monitoring
- Debugging production issues
- Data change tracking
- User activity monitoring

## 📦 Installation Steps

```bash
cd 45-audit-logging
npm install
npm run dev
```

## 📝 Key Concepts

### Audit Log Entry
```javascript
const auditEntry = {
  action: 'user.update',
  actor: { id: 'user123', type: 'user' },
  target: { type: 'user', id: 'user456' },
  changes: {
    before: { email: 'old@example.com' },
    after: { email: 'new@example.com' },
  },
  metadata: { ip: '192.168.1.1', userAgent: '...' },
  timestamp: new Date(),
};
```

### Middleware Logging
```javascript
app.use((req, res, next) => {
  auditLog.log({
    action: `${req.method} ${req.path}`,
    actor: req.user,
    ip: req.ip,
  });
  next();
});
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /audit/logs | View audit logs |
| GET | /audit/logs/:entityType/:entityId | Entity history |
| POST | /users | Create user (logged) |
| PUT | /users/:id | Update user (logged) |

## 🎓 Difficulty Level

**Intermediate** - Essential for compliance.
