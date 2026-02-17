# 03 - Basic Routing

## 🎯 What This Template Does

This template demonstrates how to organize routes in an Express.js application. It covers route parameters, query strings, route grouping, and modular route organization.

## 📚 When To Use It

- Organizing routes in a scalable way
- Understanding HTTP methods and route patterns
- Working with URL parameters and query strings
- Building RESTful endpoints

## 🔧 How It Works Internally

1. **Route Registration**: Express matches incoming requests to defined routes
2. **Route Parameters**: Dynamic segments in URLs (e.g., `/users/:id`)
3. **Query Strings**: Optional filters passed via URL (e.g., `?limit=10`)
4. **Router Modules**: Separate routers for different resources

### Matching Process:
```
Request URL → Route Matcher → First Match Wins → Handler Executed
```

## 📦 Installation Steps

```bash
cd 03-basic-routing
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
| GET | `/` | Welcome message |
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |
| GET | `/api/products` | List products with filters |
| GET | `/api/products/:id` | Get product by ID |

## 📝 Key Concepts

### Route Parameters
```javascript
// :id is a route parameter
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
});
```

### Query Strings
```javascript
// /products?category=electronics&limit=10
app.get('/products', (req, res) => {
  const { category, limit } = req.query;
});
```

### Modular Routers
```javascript
const userRouter = express.Router();
userRouter.get('/', getAllUsers);
app.use('/api/users', userRouter);
```

## 🎓 Difficulty Level

**Beginner** - Essential for building any API.
