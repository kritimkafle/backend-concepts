# 04 - Middleware Basics

## 🎯 What This Template Does

This template demonstrates how to create and use middleware in Express.js. Middleware functions have access to the request, response, and next function in the application's request-response cycle.

## 📚 When To Use It

- Adding logging to your application
- Authentication and authorization checks
- Request validation and transformation
- Adding headers to responses
- Error handling

## 🔧 How It Works Internally

1. **Middleware Chain**: Request flows through middleware in order of registration
2. **next() Function**: Passes control to the next middleware
3. **Request Modification**: Middleware can modify req and res objects
4. **Early Response**: Middleware can end the cycle by sending a response

### Request Flow:
```
Request → Middleware 1 → Middleware 2 → Route Handler → Response
              ↓              ↓
          (next())       (next())
```

## 📦 Installation Steps

```bash
cd 04-middleware-basics
npm install
npm run dev
```

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Home (all middleware applied) |
| GET | `/api/public` | Public route |
| GET | `/api/protected` | Protected route (needs API key) |
| POST | `/api/data` | Route with body validation |

## 📝 Key Concepts

### Application-Level Middleware
```javascript
app.use((req, res, next) => {
  console.log('Every request passes through here');
  next();
});
```

### Route-Specific Middleware
```javascript
app.get('/protected', authMiddleware, (req, res) => {
  // Only runs if authMiddleware calls next()
});
```

### Error-Handling Middleware
```javascript
app.use((err, req, res, next) => {
  // Has 4 parameters - Express knows it's an error handler
  res.status(500).json({ error: err.message });
});
```

## 🎓 Difficulty Level

**Beginner** - Understanding middleware is crucial for Express development.
