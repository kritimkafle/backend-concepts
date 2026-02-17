# 06 - MVC Architecture

## 🎯 What This Template Does

This template demonstrates the Model-View-Controller (MVC) architectural pattern for Express.js applications. It separates concerns into distinct layers for better organization, testing, and maintainability.

## 📚 When To Use It

- Building scalable applications
- Working in teams
- Applications that will grow over time
- When you need clear separation of concerns

## 🔧 How It Works Internally

### MVC Components:

1. **Model**: Data structure and business logic
2. **View**: Response formatting (JSON in APIs)
3. **Controller**: Handles requests, coordinates between Model and View

### Request Flow:
```
Request → Route → Controller → Service → Model → Database
                      ↓
                  Response ← View/JSON
```

## 📁 Folder Structure

```
src/
├── controllers/     # Handle HTTP requests
├── models/          # Data models and schemas
├── routes/          # Route definitions
├── services/        # Business logic
├── middleware/      # Custom middleware
├── utils/           # Utility functions
└── app.js           # Express app setup
```

## 📦 Installation Steps

```bash
cd 06-mvc-architecture
npm install
npm run dev
```

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## 📝 Key Concepts

### Controller (Thin - Only handles HTTP)
```javascript
const getUsers = async (req, res, next) => {
  const users = await userService.findAll();
  res.json({ data: users });
};
```

### Service (Business Logic)
```javascript
const findAll = async () => {
  return await User.find();
};
```

### Model (Data Structure)
```javascript
const userSchema = {
  name: String,
  email: String,
};
```

## 🎓 Difficulty Level

**Intermediate** - Fundamental architecture pattern for scalable apps.
