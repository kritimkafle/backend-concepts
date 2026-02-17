// Circuit Breaker States
const CircuitState = {
  CLOSED: 'CLOSED',     // Normal operation
  OPEN: 'OPEN',         // Blocking requests
  HALF_OPEN: 'HALF_OPEN', // Testing if service recovered
};

class CircuitBreaker {
  constructor(options = {}) {
    this.name = options.name || 'default';
    this.failureThreshold = options.failureThreshold || 5;
    this.resetTimeout = options.resetTimeout || 30000; // 30 seconds
    this.halfOpenRequests = options.halfOpenRequests || 1;
    
    this.state = CircuitState.CLOSED;
    this.failures = 0;
    this.successes = 0;
    this.lastFailureTime = null;
    this.halfOpenAttempts = 0;
    
    this.stats = {
      totalRequests: 0,
      successfulRequests: 0,
      failedRequests: 0,
      rejectedRequests: 0,
    };
  }

  async execute(fn) {
    this.stats.totalRequests++;

    // Check if circuit should transition from OPEN to HALF_OPEN
    if (this.state === CircuitState.OPEN) {
      if (Date.now() - this.lastFailureTime >= this.resetTimeout) {
        this.state = CircuitState.HALF_OPEN;
        this.halfOpenAttempts = 0;
        console.log(`🔄 Circuit ${this.name}: OPEN → HALF_OPEN`);
      } else {
        this.stats.rejectedRequests++;
        throw new Error(`Circuit ${this.name} is OPEN. Request rejected.`);
      }
    }

    // In HALF_OPEN, limit concurrent requests
    if (this.state === CircuitState.HALF_OPEN) {
      if (this.halfOpenAttempts >= this.halfOpenRequests) {
        this.stats.rejectedRequests++;
        throw new Error(`Circuit ${this.name} is HALF_OPEN. Waiting for test request result.`);
      }
      this.halfOpenAttempts++;
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  onSuccess() {
    this.stats.successfulRequests++;
    this.failures = 0;
    this.successes++;

    if (this.state === CircuitState.HALF_OPEN) {
      this.state = CircuitState.CLOSED;
      console.log(`✅ Circuit ${this.name}: HALF_OPEN → CLOSED`);
    }
  }

  onFailure() {
    this.stats.failedRequests++;
    this.failures++;
    this.lastFailureTime = Date.now();

    if (this.state === CircuitState.HALF_OPEN) {
      this.state = CircuitState.OPEN;
      console.log(`❌ Circuit ${this.name}: HALF_OPEN → OPEN`);
    } else if (this.failures >= this.failureThreshold) {
      this.state = CircuitState.OPEN;
      console.log(`🔴 Circuit ${this.name}: CLOSED → OPEN (${this.failures} failures)`);
    }
  }

  getStatus() {
    return {
      name: this.name,
      state: this.state,
      failures: this.failures,
      failureThreshold: this.failureThreshold,
      lastFailureTime: this.lastFailureTime,
      resetTimeout: this.resetTimeout,
      nextRetryAt: this.state === CircuitState.OPEN
        ? new Date(this.lastFailureTime + this.resetTimeout).toISOString()
        : null,
      stats: this.stats,
    };
  }

  reset() {
    this.state = CircuitState.CLOSED;
    this.failures = 0;
    this.successes = 0;
    this.lastFailureTime = null;
    console.log(`🔄 Circuit ${this.name}: Manually reset to CLOSED`);
  }
}

module.exports = { CircuitBreaker, CircuitState };
