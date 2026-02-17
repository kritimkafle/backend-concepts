# 31 - Response Compression

## 🎯 What This Template Does

This template demonstrates HTTP response compression using gzip and Brotli to reduce bandwidth and improve load times.

## 📚 When To Use It

- Reducing API response sizes
- Improving page load speeds
- Saving bandwidth costs
- Serving large JSON payloads

## 📦 Installation Steps

```bash
cd 31-response-compression
npm install
npm run dev
```

## 📝 Key Concepts

### Basic Compression
```javascript
const compression = require('compression');
app.use(compression());
```

### Conditional Compression
```javascript
app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  },
  threshold: 1024, // Only compress if > 1KB
  level: 6, // Compression level (1-9)
}));
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /data/small | Small response (no compression) |
| GET | /data/large | Large response (compressed) |
| GET | /data/json | Large JSON (compressed) |

## 🎓 Difficulty Level

**Beginner** - Simple performance boost.
