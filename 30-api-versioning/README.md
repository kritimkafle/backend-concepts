# 30 - API Versioning

## 🎯 What This Template Does

This template demonstrates API versioning strategies to maintain backward compatibility while evolving your API.

## 📚 When To Use It

- Introducing breaking API changes
- Maintaining multiple API versions
- Deprecating old endpoints
- Supporting legacy clients

## 📦 Installation Steps

```bash
cd 30-api-versioning
npm install
npm run dev
```

## 📝 Key Concepts

### URL Path Versioning
```javascript
// Most common approach
app.use('/api/v1', v1Routes);
app.use('/api/v2', v2Routes);
```

### Header Versioning
```javascript
app.use((req, res, next) => {
  req.apiVersion = req.headers['api-version'] || 'v1';
  next();
});
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/v1/users | V1 users (basic) |
| GET | /api/v2/users | V2 users (extended) |
| GET | /api/v1/products | V1 products |
| GET | /api/v2/products | V2 products (paginated) |

## 🎓 Difficulty Level

**Intermediate** - Essential for API maintenance.
