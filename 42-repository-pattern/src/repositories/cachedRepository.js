// Cached Repository Decorator
class CachedRepository {
  constructor(repository, ttlMs = 60000) {
    this.repository = repository;
    this.cache = new Map();
    this.ttl = ttlMs;
  }

  getCacheKey(method, ...args) {
    return `${method}:${JSON.stringify(args)}`;
  }

  isExpired(entry) {
    return Date.now() - entry.timestamp > this.ttl;
  }

  async findAll() {
    const key = this.getCacheKey('findAll');
    const cached = this.cache.get(key);

    if (cached && !this.isExpired(cached)) {
      console.log('Cache HIT: findAll');
      return cached.data;
    }

    console.log('Cache MISS: findAll');
    const data = await this.repository.findAll();
    this.cache.set(key, { data, timestamp: Date.now() });
    return data;
  }

  async findById(id) {
    const key = this.getCacheKey('findById', id);
    const cached = this.cache.get(key);

    if (cached && !this.isExpired(cached)) {
      console.log(`Cache HIT: findById(${id})`);
      return cached.data;
    }

    console.log(`Cache MISS: findById(${id})`);
    const data = await this.repository.findById(id);
    if (data) {
      this.cache.set(key, { data, timestamp: Date.now() });
    }
    return data;
  }

  async findBy(criteria) {
    // Don't cache complex queries by default
    return this.repository.findBy(criteria);
  }

  async create(data) {
    this.invalidateCache();
    return this.repository.create(data);
  }

  async update(id, data) {
    this.invalidateCache();
    return this.repository.update(id, data);
  }

  async delete(id) {
    this.invalidateCache();
    return this.repository.delete(id);
  }

  invalidateCache() {
    console.log('Cache invalidated');
    this.cache.clear();
  }
}

module.exports = CachedRepository;
