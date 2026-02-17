# 08 - Input Validation (Zod)

## 🎯 What This Template Does

This template demonstrates input validation using Zod - a TypeScript-first schema declaration and validation library. It shows how to validate request bodies, query parameters, and URL parameters.

## 📚 When To Use It

- Validating user input
- Ensuring data integrity
- Type-safe validation in TypeScript projects
- Complex validation rules

## 🔧 How It Works Internally

1. **Schema Definition**: Define expected shape and types of data
2. **Validation**: Parse incoming data against schema
3. **Error Handling**: Transform validation errors into user-friendly messages
4. **Type Inference**: Get TypeScript types from schemas (bonus!)

### Validation Flow:
```
Request Data → Zod Schema → Valid Data (or) → Validation Error
```

## 📦 Installation Steps

```bash
cd 08-input-validation-zod
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create user (validated) |
| PUT | `/api/users/:id` | Update user (validated) |
| GET | `/api/products` | List products (query validated) |

## 📝 Key Concepts

### Basic Schema
```javascript
const userSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  age: z.number().int().positive().optional(),
});
```

### Validation Middleware
```javascript
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.errors });
  }
  req.validatedData = result.data;
  next();
};
```

## 🎓 Difficulty Level

**Intermediate** - Essential for robust API development.
