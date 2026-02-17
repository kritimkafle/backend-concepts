# 32 - Session Management

## 🎯 What This Template Does

This template demonstrates server-side session management using express-session for maintaining user state across requests.

## 📚 When To Use It

- Shopping cart persistence
- User login sessions
- Multi-step forms
- Remember user preferences

## 📦 Installation Steps

```bash
cd 32-session-management
npm install
npm run dev
```

## 🔧 Environment Variables

```env
PORT=3000
SESSION_SECRET=your-secret-key
```

## 📝 Key Concepts

### Session Setup
```javascript
const session = require('express-session');

app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, // true in production with HTTPS
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
  },
}));
```

### Using Sessions
```javascript
// Store data
req.session.userId = user.id;

// Read data
const userId = req.session.userId;

// Destroy session
req.session.destroy();
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /auth/login | Login (creates session) |
| GET | /auth/logout | Logout (destroys session) |
| GET | /profile | Get session data |
| POST | /cart/add | Add to cart (session) |
| GET | /cart | View cart |

## 🎓 Difficulty Level

**Beginner** - Fundamental for stateful apps.
