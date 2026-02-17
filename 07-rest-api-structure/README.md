# 07 - REST API Structure

## 🎯 What This Template Does

This template demonstrates how to design and structure a RESTful API following REST architectural principles and best practices.

## 📚 When To Use It

- Building public or internal APIs
- Creating microservices
- Developing mobile app backends
- Third-party integrations

## 🔧 How It Works Internally

### REST Principles:
1. **Stateless**: Each request contains all necessary information
2. **Resource-Based**: URLs represent resources (nouns, not verbs)
3. **HTTP Methods**: Use proper methods (GET, POST, PUT, DELETE)
4. **Status Codes**: Return appropriate HTTP status codes
5. **HATEOAS**: Include links to related resources

## 📦 Installation Steps

```bash
cd 07-rest-api-structure
npm install
npm run dev
```

## 🛣️ API Design

### Resource Naming Convention
```
GET    /api/v1/resources          # List all
GET    /api/v1/resources/:id      # Get one
POST   /api/v1/resources          # Create
PUT    /api/v1/resources/:id      # Update (full)
PATCH  /api/v1/resources/:id      # Update (partial)
DELETE /api/v1/resources/:id      # Delete
```

### Nested Resources
```
GET /api/v1/users/:userId/posts   # Get user's posts
POST /api/v1/users/:userId/posts  # Create post for user
```

## 📝 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "pagination": { ... }
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required"
  }
}
```

## 🎓 Difficulty Level

**Intermediate** - Essential for professional API development.
