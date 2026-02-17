# 46 - Circuit Breaker Pattern

## 🎯 What This Template Does

This template demonstrates the Circuit Breaker pattern for handling failures in distributed systems - preventing cascade failures when external services are down.

## 📚 When To Use It

- Microservices communication
- External API calls
- Database connections
- Preventing cascade failures
- Graceful degradation

## 📦 Installation Steps

```bash
cd 46-circuit-breaker
npm install
npm run dev
```

## 📝 Key Concepts

### Circuit States
```
CLOSED → (failures exceed threshold) → OPEN
OPEN → (timeout expires) → HALF-OPEN
HALF-OPEN → (success) → CLOSED
HALF-OPEN → (failure) → OPEN
```

### Implementation
```javascript
const breaker = new CircuitBreaker({
  failureThreshold: 5,
  resetTimeout: 30000,
});

try {
  const result = await breaker.execute(() => 
    callExternalService()
  );
} catch (error) {
  // Circuit is open or call failed
  return fallbackResponse();
}
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /external | Call external service (with breaker) |
| GET | /circuit/status | View circuit status |
| POST | /circuit/reset | Reset circuit |
| POST | /simulate/failure | Simulate failures |

## 🎓 Difficulty Level

**Advanced** - Resilience pattern.
