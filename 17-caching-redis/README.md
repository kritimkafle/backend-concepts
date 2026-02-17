# 17 - Caching with Redis

## 🎯 What This Template Does

This template demonstrates Redis caching integration with Express.js for improved performance, session storage, and data caching strategies.

## 📚 When To Use It

- High-traffic APIs needing performance optimization
- Expensive database queries that can be cached
- Session storage in distributed systems
- Real-time data with TTL requirements
- API response caching

## 🔧 How It Works Internally

1. **Connection**: Establish Redis connection pool
2. **Cache Middleware**: Check cache before hitting database
3. **TTL Management**: Set expiration for cached data
4. **Invalidation**: Clear cache when data changes

### Cache Flow:
```
Request → Check Cache → Cache Hit? → Return Cached
                      → Cache Miss? → Fetch Data → Store in Cache → Return
```

## 📦 Installation Steps

```bash
cd 17-caching-redis
npm install
# Start Redis server (Docker example)
docker run -d -p 6379:6379 redis:alpine
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379` |
| `CACHE_TTL` | Default cache TTL (seconds) | `3600` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Cached product list |
| GET | `/api/products/:id` | Cached product details |
| POST | `/api/products` | Create & invalidate cache |
| GET | `/api/stats` | Cached expensive computation |

## 📝 Key Concepts

### Cache Middleware
```javascript
const cacheMiddleware = (ttl) => async (req, res, next) => {
  const key = `cache:${req.originalUrl}`;
  const cached = await redis.get(key);
  
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  res.sendResponse = res.json;
  res.json = (data) => {
    redis.setex(key, ttl, JSON.stringify(data));
    res.sendResponse(data);
  };
  next();
};
```

### Cache Invalidation
```javascript
const invalidateCache = async (pattern) => {
  const keys = await redis.keys(`cache:${pattern}*`);
  if (keys.length) await redis.del(keys);
};
```

## 🎓 Difficulty Level

**Advanced** - Essential for high-performance applications.
