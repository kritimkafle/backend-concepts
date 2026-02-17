# 21 - Security Best Practices (Helmet & CORS)

## 🎯 What This Template Does

This template demonstrates essential security practices for Express.js applications using Helmet for HTTP headers and CORS for cross-origin resource sharing.

## 📚 When To Use It

- Any production Express.js application
- APIs consumed by web frontends
- Applications requiring security headers
- Multi-origin deployments

## 🔧 How It Works Internally

1. **Helmet**: Sets security-related HTTP headers
2. **CORS**: Controls cross-origin access
3. **Rate Limiting**: Prevents abuse
4. **Input Sanitization**: Prevents injection attacks

### Security Layers:
```
Request → CORS → Helmet → Rate Limit → Sanitize → Your App
```

## 📦 Installation Steps

```bash
cd 21-security-helmet-cors
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `CORS_ORIGIN` | Allowed origins | `*` |
| `NODE_ENV` | Environment | `development` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/secure` | Test secure endpoint |
| GET | `/api/headers` | View security headers |
| OPTIONS | `*` | CORS preflight |

## 📝 Key Concepts

### Helmet Configuration
```javascript
app.use(helmet({
  contentSecurityPolicy: { directives: { defaultSrc: ["'self'"] } },
  hsts: { maxAge: 31536000, includeSubDomains: true },
  noSniff: true,
  xssFilter: true,
}));
```

### CORS Configuration
```javascript
app.use(cors({
  origin: ['https://yoursite.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
  maxAge: 86400,
}));
```

## 🎓 Difficulty Level

**Advanced** - Critical for production security.
