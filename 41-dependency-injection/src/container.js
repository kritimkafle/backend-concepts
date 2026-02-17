// Simple DI Container
class Container {
  constructor() {
    this.services = new Map();
    this.singletons = new Map();
  }

  // Register a factory function
  register(name, factory, singleton = false) {
    this.services.set(name, { factory, singleton });
    return this;
  }

  // Resolve a service
  resolve(name) {
    const service = this.services.get(name);
    if (!service) {
      throw new Error(`Service '${name}' not registered`);
    }

    if (service.singleton) {
      if (!this.singletons.has(name)) {
        this.singletons.set(name, service.factory(this));
      }
      return this.singletons.get(name);
    }

    return service.factory(this);
  }

  // Check if service is registered
  has(name) {
    return this.services.has(name);
  }
}

module.exports = Container;
