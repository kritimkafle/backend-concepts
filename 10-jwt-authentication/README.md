# 10 - JWT Authentication

## 🎯 What This Template Does

This template demonstrates JWT (JSON Web Token) based authentication in Express.js. It covers token generation, verification, refresh tokens, and protected routes.

## 📚 When To Use It

- Stateless authentication for APIs
- Mobile app backends
- Microservices authentication
- Single Sign-On (SSO) implementations

## 🔧 How It Works Internally

### JWT Structure:
```
Header.Payload.Signature
```

1. **Header**: Token type and algorithm
2. **Payload**: Claims (user data, expiration)
3. **Signature**: Verifies token integrity

### Authentication Flow:
```
Login → Generate JWT → Client stores token
Request → Send token in header → Verify → Allow/Deny
```

## 📦 Installation Steps

```bash
cd 10-jwt-authentication
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `JWT_SECRET` | Secret for signing tokens | Required |
| `JWT_EXPIRES_IN` | Access token expiry | `15m` |
| `JWT_REFRESH_SECRET` | Refresh token secret | Required |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry | `7d` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login, get tokens |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Logout (invalidate refresh) |
| GET | `/api/protected` | Protected route example |
| GET | `/api/profile` | Get current user profile |

## 📝 Key Concepts

### Generating Token
```javascript
const jwt = require('jsonwebtoken');

const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: '15m' }
);
```

### Verifying Token
```javascript
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### Auth Middleware
```javascript
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded;
  next();
};
```

## 🎓 Difficulty Level

**Intermediate** - Standard for modern API authentication.
