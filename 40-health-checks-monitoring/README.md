# 40 - Health Checks & Monitoring

## 🎯 What This Template Does

This template demonstrates health check endpoints and basic monitoring for production readiness - checking database connections, memory usage, and service status.

## 📚 When To Use It

- Container orchestration (Kubernetes)
- Load balancer health checks
- Monitoring dashboards
- Uptime monitoring
- Service discovery

## 📦 Installation Steps

```bash
cd 40-health-checks-monitoring
npm install
npm run dev
```

## 📝 Key Concepts

### Basic Health Check
```javascript
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});
```

### Detailed Health Check
```javascript
app.get('/health/detailed', async (req, res) => {
  const health = {
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    database: await checkDatabase(),
    redis: await checkRedis(),
  };
  res.json(health);
});
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /health | Simple health check |
| GET | /health/live | Liveness probe |
| GET | /health/ready | Readiness probe |
| GET | /metrics | Application metrics |

## 🎓 Difficulty Level

**Intermediate** - Essential for production.
