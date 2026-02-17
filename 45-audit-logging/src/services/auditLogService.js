const { v4: uuidv4 } = require('uuid');

// Audit Log Service
class AuditLogService {
  constructor() {
    this.logs = [];
  }

  // Log an audit entry
  log(entry) {
    const auditEntry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      action: entry.action,
      actor: {
        id: entry.actor?.id || 'system',
        type: entry.actor?.type || 'system',
        email: entry.actor?.email,
      },
      target: {
        type: entry.target?.type,
        id: entry.target?.id,
      },
      changes: entry.changes || null,
      metadata: {
        ip: entry.metadata?.ip,
        userAgent: entry.metadata?.userAgent,
        requestId: entry.metadata?.requestId,
        ...entry.metadata,
      },
      status: entry.status || 'success',
    };

    this.logs.unshift(auditEntry);
    
    // Keep only last 1000 entries (in production, persist to DB)
    if (this.logs.length > 1000) {
      this.logs = this.logs.slice(0, 1000);
    }

    console.log(`📋 AUDIT: ${auditEntry.action} by ${auditEntry.actor.id}`);
    return auditEntry;
  }

  // Get all logs with filtering
  getLogs(filters = {}) {
    let results = [...this.logs];

    if (filters.action) {
      results = results.filter(log => log.action.includes(filters.action));
    }

    if (filters.actorId) {
      results = results.filter(log => log.actor.id === filters.actorId);
    }

    if (filters.targetType) {
      results = results.filter(log => log.target.type === filters.targetType);
    }

    if (filters.targetId) {
      results = results.filter(log => log.target.id === filters.targetId);
    }

    if (filters.startDate) {
      results = results.filter(log => log.timestamp >= filters.startDate);
    }

    if (filters.endDate) {
      results = results.filter(log => log.timestamp <= filters.endDate);
    }

    // Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const start = (page - 1) * limit;

    return {
      logs: results.slice(start, start + limit),
      total: results.length,
      page,
      totalPages: Math.ceil(results.length / limit),
    };
  }

  // Get entity history
  getEntityHistory(entityType, entityId) {
    return this.logs.filter(
      log => log.target.type === entityType && log.target.id === entityId
    );
  }

  // Get actor activity
  getActorActivity(actorId) {
    return this.logs.filter(log => log.actor.id === actorId);
  }
}

module.exports = AuditLogService;
