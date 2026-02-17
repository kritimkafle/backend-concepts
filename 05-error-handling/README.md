# 05 - Error Handling

## 🎯 What This Template Does

This template demonstrates comprehensive error handling patterns in Express.js, including custom error classes, async error handling, and centralized error responses.

## 📚 When To Use It

- Building production-ready APIs
- Implementing consistent error responses
- Handling async/await errors gracefully
- Creating custom error types for different scenarios

## 🔧 How It Works Internally

1. **Custom Error Classes**: Define different error types with status codes
2. **Async Wrapper**: Catches errors from async route handlers
3. **Error Middleware**: Centralizes error processing and response formatting
4. **Error Logging**: Records errors for debugging and monitoring

### Error Flow:
```
Error Thrown → asyncHandler catches → Error Middleware → Formatted Response
```

## 📦 Installation Steps

```bash
cd 05-error-handling
npm install
npm run dev
```

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/success` | Successful response |
| GET | `/api/not-found` | 404 error example |
| GET | `/api/bad-request` | 400 error example |
| GET | `/api/unauthorized` | 401 error example |
| GET | `/api/server-error` | 500 error example |
| GET | `/api/async-error` | Async error example |

## 📝 Key Concepts

### Custom Error Class
```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}
```

### Async Handler Wrapper
```javascript
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
```

### Using Async Handler
```javascript
router.get('/users', asyncHandler(async (req, res) => {
  const users = await User.find();
  res.json(users);
}));
```

## 🎓 Difficulty Level

**Beginner** - Essential for production applications.
