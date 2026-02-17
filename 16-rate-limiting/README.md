# 16 - Rate Limiting

## 🎯 What This Template Does

This template demonstrates API rate limiting using `express-rate-limit` to protect your Express.js API from abuse, DDoS attacks, and excessive requests.

## 📚 When To Use It

- Public APIs exposed to the internet
- Authentication endpoints (login, register)
- Resource-intensive operations
- Any API requiring protection from abuse

## 🔧 How It Works Internally

1. **Window-based Limiting**: Tracks requests in time windows
2. **Identifier**: Uses IP address (or custom key) to identify clients
3. **Counter**: Counts requests per identifier per window
4. **Limit Enforcement**: Blocks requests when limit exceeded

### Rate Limit Flow:
```
Request → Identify Client → Check Counter → Allow/Block → Update Counter
```

## 📦 Installation Steps

```bash
cd 16-rate-limiting
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `RATE_LIMIT_WINDOW_MS` | Window duration (ms) | `900000` (15 min) |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |

## 🛣️ Example API Routes

| Method | Endpoint | Rate Limit |
|--------|----------|------------|
| POST | `/api/auth/login` | 5 per 15 min |
| POST | `/api/auth/register` | 3 per hour |
| GET | `/api/data` | 100 per 15 min |
| POST | `/api/upload` | 10 per hour |

## 📝 Key Concepts

### Global Rate Limiter
```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: { error: 'Too many requests' },
  standardHeaders: true, // X-RateLimit-* headers
});
app.use(limiter);
```

### Route-Specific Limiter
```javascript
const strictLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // 5 attempts
  skipSuccessfulRequests: true,
});
app.post('/login', strictLimiter, loginHandler);
```

## 🎓 Difficulty Level

**Advanced** - Important for production API security.
