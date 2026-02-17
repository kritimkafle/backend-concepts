require('dotenv').config();
const express = require('express');
const os = require('os');

const app = express();
app.use(express.json());

// Track app start time
const startTime = Date.now();
let requestCount = 0;
let errorCount = 0;

// Middleware to count requests
app.use((req, res, next) => {
  requestCount++;
  res.on('finish', () => {
    if (res.statusCode >= 400) errorCount++;
  });
  next();
});

// Simulated service checks
const checkDatabase = async () => {
  // Simulate DB check (replace with real check)
  await new Promise(resolve => setTimeout(resolve, 10));
  return { status: 'connected', latency: '5ms' };
};

const checkRedis = async () => {
  // Simulate Redis check
  await new Promise(resolve => setTimeout(resolve, 5));
  return { status: 'connected', latency: '2ms' };
};

const checkExternalAPI = async () => {
  // Simulate external API check
  await new Promise(resolve => setTimeout(resolve, 50));
  return { status: 'available', latency: '50ms' };
};

app.get('/', (req, res) => {
  res.json({
    message: 'Health Checks & Monitoring Demo',
    endpoints: {
      'GET /health': 'Simple health check',
      'GET /health/live': 'Liveness probe (for Kubernetes)',
      'GET /health/ready': 'Readiness probe (for Kubernetes)',
      'GET /health/detailed': 'Detailed health with dependencies',
      'GET /metrics': 'Application metrics',
      'GET /info': 'Application info',
    },
  });
});

// Simple health check (for load balancers)
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

// Liveness probe - Is the app running?
app.get('/health/live', (req, res) => {
  // Always return 200 if the process is alive
  res.json({
    status: 'alive',
    uptime: process.uptime(),
  });
});

// Readiness probe - Is the app ready to receive traffic?
app.get('/health/ready', async (req, res) => {
  try {
    // Check critical dependencies
    const dbCheck = await checkDatabase();
    
    if (dbCheck.status !== 'connected') {
      return res.status(503).json({
        status: 'not ready',
        reason: 'Database unavailable',
      });
    }

    res.json({
      status: 'ready',
      checks: { database: dbCheck },
    });
  } catch (error) {
    res.status(503).json({
      status: 'not ready',
      error: error.message,
    });
  }
});

// Detailed health check
app.get('/health/detailed', async (req, res) => {
  const checks = await Promise.allSettled([
    checkDatabase(),
    checkRedis(),
    checkExternalAPI(),
  ]);

  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version || '1.0.0',
    checks: {
      database: checks[0].status === 'fulfilled' ? checks[0].value : { status: 'error', error: checks[0].reason },
      redis: checks[1].status === 'fulfilled' ? checks[1].value : { status: 'error', error: checks[1].reason },
      externalAPI: checks[2].status === 'fulfilled' ? checks[2].value : { status: 'error', error: checks[2].reason },
    },
    system: {
      memory: {
        total: `${Math.round(os.totalmem() / 1024 / 1024)} MB`,
        free: `${Math.round(os.freemem() / 1024 / 1024)} MB`,
        used: `${Math.round((os.totalmem() - os.freemem()) / 1024 / 1024)} MB`,
      },
      cpu: os.cpus().length,
      loadAverage: os.loadavg(),
    },
    process: {
      memory: {
        heapUsed: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`,
        heapTotal: `${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)} MB`,
        rss: `${Math.round(process.memoryUsage().rss / 1024 / 1024)} MB`,
      },
      pid: process.pid,
      nodeVersion: process.version,
    },
  };

  // Set status based on checks
  const allHealthy = Object.values(health.checks).every(c => c.status !== 'error');
  health.status = allHealthy ? 'healthy' : 'degraded';

  res.status(allHealthy ? 200 : 503).json(health);
});

// Application metrics
app.get('/metrics', (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
  const memory = process.memoryUsage();

  res.json({
    uptime: {
      seconds: uptimeSeconds,
      formatted: `${Math.floor(uptimeSeconds / 3600)}h ${Math.floor((uptimeSeconds % 3600) / 60)}m ${uptimeSeconds % 60}s`,
    },
    requests: {
      total: requestCount,
      errors: errorCount,
      errorRate: requestCount > 0 ? `${((errorCount / requestCount) * 100).toFixed(2)}%` : '0%',
    },
    memory: {
      heapUsed: memory.heapUsed,
      heapTotal: memory.heapTotal,
      external: memory.external,
      rss: memory.rss,
    },
    timestamp: new Date().toISOString(),
  });
});

// Application info
app.get('/info', (req, res) => {
  res.json({
    name: 'health-checks-monitoring',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    node: process.version,
    platform: process.platform,
    arch: process.arch,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
