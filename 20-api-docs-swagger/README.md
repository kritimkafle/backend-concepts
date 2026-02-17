# 20 - API Documentation (Swagger/OpenAPI)

## 🎯 What This Template Does

This template demonstrates API documentation with Swagger/OpenAPI using swagger-jsdoc and swagger-ui-express for interactive, auto-generated documentation.

## 📚 When To Use It

- Public APIs requiring documentation
- Team collaboration on APIs
- API versioning documentation
- Generating client SDKs
- API testing with interactive UI

## 🔧 How It Works Internally

1. **JSDoc Comments**: Define API specs in code comments
2. **swagger-jsdoc**: Parses comments into OpenAPI spec
3. **swagger-ui-express**: Renders interactive documentation
4. **OpenAPI 3.0**: Standard specification format

### Documentation Flow:
```
JSDoc Comments → swagger-jsdoc → OpenAPI Spec → Swagger UI → Interactive Docs
```

## 📦 Installation Steps

```bash
cd 20-api-docs-swagger
npm install
npm run dev
# Visit http://localhost:3000/api-docs
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `API_VERSION` | API version | `1.0.0` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api-docs` | Swagger UI |
| GET | `/api-docs.json` | OpenAPI JSON |
| GET | `/api/users` | List users (documented) |
| POST | `/api/users` | Create user (documented) |

## 📝 Key Concepts

### Swagger Configuration
```javascript
const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'My API', version: '1.0.0' },
  },
  apis: ['./src/routes/*.js'],
});
```

### Route Documentation
```javascript
/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: List of users
 */
router.get('/', getUsers);
```

## 🎓 Difficulty Level

**Advanced** - Professional API documentation standard.
