const BaseRepository = require('./baseRepository');

// In-memory implementation of ProductRepository
class ProductRepository extends BaseRepository {
  constructor() {
    super();
    this.products = [
      { id: 1, name: 'Laptop', category: 'electronics', price: 999.99, stock: 50 },
      { id: 2, name: 'Mouse', category: 'electronics', price: 29.99, stock: 200 },
      { id: 3, name: 'Desk Chair', category: 'furniture', price: 299.99, stock: 30 },
    ];
    this.nextId = 4;
  }

  findAll() {
    return Promise.resolve([...this.products]);
  }

  findById(id) {
    const product = this.products.find(p => p.id === parseInt(id));
    return Promise.resolve(product || null);
  }

  findBy(criteria) {
    let results = [...this.products];
    
    if (criteria.category) {
      results = results.filter(p => p.category === criteria.category);
    }
    if (criteria.minPrice) {
      results = results.filter(p => p.price >= criteria.minPrice);
    }
    if (criteria.maxPrice) {
      results = results.filter(p => p.price <= criteria.maxPrice);
    }

    return Promise.resolve(results);
  }

  create(data) {
    const product = {
      id: this.nextId++,
      name: data.name,
      category: data.category || 'general',
      price: data.price || 0,
      stock: data.stock || 0,
      createdAt: new Date().toISOString(),
    };
    this.products.push(product);
    return Promise.resolve(product);
  }

  update(id, data) {
    const index = this.products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return Promise.resolve(null);

    this.products[index] = {
      ...this.products[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return Promise.resolve(this.products[index]);
  }

  delete(id) {
    const index = this.products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return Promise.resolve(false);

    this.products.splice(index, 1);
    return Promise.resolve(true);
  }
}

module.exports = ProductRepository;
