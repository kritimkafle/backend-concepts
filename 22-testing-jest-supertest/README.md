# 22 - Testing with Jest and Supertest

## 🎯 What This Template Does

This template demonstrates comprehensive API testing with Jest and Supertest for Express.js applications, including unit tests, integration tests, and test coverage.

## 📚 When To Use It

- API endpoint testing
- Service and utility unit tests
- Database integration tests
- CI/CD pipeline testing
- Test-driven development (TDD)

## 🔧 How It Works Internally

1. **Jest**: Test runner and assertion library
2. **Supertest**: HTTP assertions for Express
3. **Mocking**: Isolate units with mocks
4. **Coverage**: Track code coverage

### Testing Flow:
```
Write Test → Run Jest → Execute Tests → Assert Results → Generate Coverage
```

## 📦 Installation Steps

```bash
cd 22-testing-jest-supertest
npm install
npm test
npm run test:coverage
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `test` |
| `PORT` | Server port | `3001` |

## 🛣️ Test Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:watch` | Watch mode |
| `npm run test:coverage` | With coverage |

## 📝 Key Concepts

### Unit Test
```javascript
describe('UserService', () => {
  test('should create user', async () => {
    const user = await UserService.create({ name: 'John' });
    expect(user.name).toBe('John');
  });
});
```

### Integration Test
```javascript
describe('GET /api/users', () => {
  test('should return users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body.data).toBeInstanceOf(Array);
  });
});
```

## 🎓 Difficulty Level

**Advanced** - Essential for quality assurance.
