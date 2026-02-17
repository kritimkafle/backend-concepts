require('dotenv').config();
const express = require('express');
const { CircuitBreaker } = require('./circuitBreaker');

const app = express();
app.use(express.json());

// Create circuit breaker instance
const externalServiceBreaker = new CircuitBreaker({
  name: 'external-api',
  failureThreshold: 3,
  resetTimeout: 10000, // 10 seconds for demo
});

// Simulate external service
let simulateFailure = false;
let failureCount = 0;

const callExternalService = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));

  if (simulateFailure) {
    failureCount++;
    throw new Error('External service unavailable');
  }

  return {
    data: 'Response from external service',
    timestamp: new Date().toISOString(),
  };
};

// Fallback response
const getFallbackResponse = () => ({
  data: 'Cached/fallback response',
  source: 'fallback',
  timestamp: new Date().toISOString(),
});

app.get('/', (req, res) => {
  res.json({
    message: 'Circuit Breaker Pattern Demo',
    states: {
      CLOSED: 'Normal operation, requests pass through',
      OPEN: 'Requests blocked, returns fallback immediately',
      HALF_OPEN: 'Testing if service recovered',
    },
    endpoints: {
      'GET /external': 'Call external service (protected by circuit breaker)',
      'GET /circuit/status': 'View circuit breaker status',
      'POST /circuit/reset': 'Manually reset circuit',
      'POST /simulate/failure': 'Toggle failure simulation',
      'GET /simulate/status': 'Check simulation status',
    },
    config: {
      failureThreshold: externalServiceBreaker.failureThreshold,
      resetTimeout: `${externalServiceBreaker.resetTimeout / 1000}s`,
    },
  });
});

// Call external service with circuit breaker
app.get('/external', async (req, res) => {
  try {
    const result = await externalServiceBreaker.execute(callExternalService);
    res.json({
      success: true,
      circuitState: externalServiceBreaker.state,
      ...result,
    });
  } catch (error) {
    // Return fallback response when circuit is open or service fails
    const fallback = getFallbackResponse();
    res.status(503).json({
      success: false,
      error: error.message,
      circuitState: externalServiceBreaker.state,
      ...fallback,
    });
  }
});

// Get circuit status
app.get('/circuit/status', (req, res) => {
  res.json(externalServiceBreaker.getStatus());
});

// Reset circuit
app.post('/circuit/reset', (req, res) => {
  externalServiceBreaker.reset();
  res.json({
    message: 'Circuit breaker reset',
    status: externalServiceBreaker.getStatus(),
  });
});

// Toggle failure simulation
app.post('/simulate/failure', (req, res) => {
  simulateFailure = !simulateFailure;
  if (!simulateFailure) {
    failureCount = 0;
  }
  res.json({
    simulateFailure,
    message: simulateFailure
      ? 'External service will now fail'
      : 'External service will now succeed',
  });
});

// Check simulation status
app.get('/simulate/status', (req, res) => {
  res.json({
    simulateFailure,
    failureCount,
    circuitStatus: externalServiceBreaker.getStatus(),
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
