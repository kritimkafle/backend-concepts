# 42 - Repository Pattern

## 🎯 What This Template Does

This template demonstrates the Repository Pattern - abstracting data access logic behind a clean interface, making it easy to swap databases or add caching.

## 📚 When To Use It

- Decoupling business logic from data access
- Supporting multiple data sources
- Adding caching layer
- Unit testing with mock repositories
- Clean architecture

## 📦 Installation Steps

```bash
cd 42-repository-pattern
npm install
npm run dev
```

## 📝 Key Concepts

### Repository Interface
```javascript
class IRepository {
  findAll() {}
  findById(id) {}
  create(data) {}
  update(id, data) {}
  delete(id) {}
}
```

### Implementation
```javascript
class UserRepository extends IRepository {
  constructor(database) {
    this.db = database;
  }

  async findAll() {
    return this.db.query('SELECT * FROM users');
  }
}
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /products | List products |
| POST | /products | Create product |
| GET | /products/:id | Get by ID |
| PUT | /products/:id | Update product |
| DELETE | /products/:id | Delete product |

## 🎓 Difficulty Level

**Intermediate** - Clean architecture pattern.
