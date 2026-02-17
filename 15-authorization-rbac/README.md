# 15 - Authorization (RBAC)

## 🎯 What This Template Does

This template demonstrates Role-Based Access Control (RBAC) for Express.js applications. It shows how to implement permission-based authorization with roles, permissions, and resource-level access control.

## 📚 When To Use It

- Multi-user applications with different access levels
- Admin panels with varying privileges
- Enterprise applications with complex permission structures
- Any system requiring fine-grained access control

## 🔧 How It Works Internally

1. **Roles**: Define user groups (admin, editor, user)
2. **Permissions**: Define allowed actions (read, write, delete)
3. **Role-Permission Mapping**: Connect roles to permissions
4. **Middleware**: Check permissions before allowing access

### Authorization Flow:
```
Request → Authenticate → Get User Role → Check Permission → Allow/Deny
```

## 📦 Installation Steps

```bash
cd 15-authorization-rbac
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `JWT_SECRET` | JWT secret key | Required |

## 🛣️ Example API Routes

| Method | Endpoint | Permission Required |
|--------|----------|---------------------|
| GET | `/api/posts` | `posts:read` |
| POST | `/api/posts` | `posts:create` |
| DELETE | `/api/posts/:id` | `posts:delete` |
| GET | `/api/admin/users` | `admin:access` |
| PUT | `/api/users/:id/role` | `users:manage-roles` |

## 📝 Key Concepts

### Role-Permission Matrix
```javascript
const roles = {
  admin: ['*'], // All permissions
  editor: ['posts:read', 'posts:create', 'posts:update'],
  user: ['posts:read'],
};
```

### Permission Middleware
```javascript
const requirePermission = (permission) => (req, res, next) => {
  if (hasPermission(req.user.role, permission)) {
    next();
  } else {
    res.status(403).json({ error: 'Forbidden' });
  }
};
```

## 🎓 Difficulty Level

**Advanced** - Essential for enterprise applications.
