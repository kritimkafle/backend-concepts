require('dotenv').config();
const express = require('express');
const os = require('os');

const app = express();
app.use(express.json());

const startTime = Date.now();

app.get('/', (req, res) => {
  res.json({
    message: 'Docker Containerization Demo',
    description: 'Node.js app running in Docker container',
    environment: process.env.NODE_ENV || 'development',
    docker: {
      build: 'docker build -t myapp .',
      run: 'docker run -p 3000:3000 myapp',
      compose: 'docker-compose up',
      composeDev: 'docker-compose --profile dev up',
    },
    endpoints: {
      'GET /': 'This info',
      'GET /health': 'Health check (for Docker HEALTHCHECK)',
      'GET /env': 'Environment information',
      'GET /metrics': 'Container metrics',
    },
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Environment info
app.get('/env', (req, res) => {
  res.json({
    nodeEnv: process.env.NODE_ENV || 'development',
    nodeVersion: process.version,
    platform: process.platform,
    arch: process.arch,
    hostname: os.hostname(),
    isDocker: process.env.DOCKER === 'true' || Boolean(process.env.container),
  });
});

// Container metrics
app.get('/metrics', (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
  const memory = process.memoryUsage();

  res.json({
    uptime: {
      seconds: uptimeSeconds,
      formatted: `${Math.floor(uptimeSeconds / 3600)}h ${Math.floor((uptimeSeconds % 3600) / 60)}m ${uptimeSeconds % 60}s`,
    },
    memory: {
      heapUsed: `${Math.round(memory.heapUsed / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(memory.heapTotal / 1024 / 1024)} MB`,
      rss: `${Math.round(memory.rss / 1024 / 1024)} MB`,
    },
    system: {
      totalMemory: `${Math.round(os.totalmem() / 1024 / 1024)} MB`,
      freeMemory: `${Math.round(os.freemem() / 1024 / 1024)} MB`,
      cpus: os.cpus().length,
      loadAverage: os.loadavg(),
    },
    container: {
      pid: process.pid,
      hostname: os.hostname(),
    },
  });
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  server.close(() => {
    console.log('HTTP server closed.');
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    console.error('Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 Environment: ${process.env.NODE_ENV || 'development'}`);
});
