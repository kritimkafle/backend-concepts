# 41 - Dependency Injection

## 🎯 What This Template Does

This template demonstrates the Dependency Injection (DI) pattern for loosely coupled, testable code using a simple DI container.

## 📚 When To Use It

- Large applications
- Testable code (easy mocking)
- Swappable implementations
- Managing complex dependencies
- Following SOLID principles

## 📦 Installation Steps

```bash
cd 41-dependency-injection
npm install
npm run dev
```

## 📝 Key Concepts

### DI Container
```javascript
class Container {
  constructor() {
    this.services = new Map();
  }

  register(name, factory) {
    this.services.set(name, factory);
  }

  resolve(name) {
    const factory = this.services.get(name);
    return factory(this);
  }
}
```

### Using DI
```javascript
container.register('userService', (c) => 
  new UserService(c.resolve('userRepository'))
);

const userService = container.resolve('userService');
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /users | List users (via DI service) |
| POST | /users | Create user |
| GET | /users/:id | Get user by ID |

## 🎓 Difficulty Level

**Advanced** - Architectural pattern.
