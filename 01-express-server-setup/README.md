# 01 - Express Server Setup

## 🎯 What This Template Does

This template provides a basic Express.js server configuration - the foundation for all Node.js backend applications. It demonstrates how to create a simple HTTP server that can handle incoming requests.

## 📚 When To Use It

- Starting a new backend project from scratch
- Learning Express.js fundamentals
- Creating a simple API server
- Building microservices

## 🔧 How It Works Internally

1. **Express Application**: Creates an Express app instance
2. **Middleware Setup**: Configures basic middleware (JSON parsing, URL encoding)
3. **Route Handling**: Defines routes to handle HTTP requests
4. **Server Listening**: Binds the app to a port and starts listening

### Request Flow:
```
Client Request → Express App → Middleware → Route Handler → Response
```

## 📦 Installation Steps

```bash
# Navigate to template folder
cd 01-express-server-setup

# Install dependencies
npm install

# Start the server
npm start

# For development with auto-reload
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number | `3000` |
| `NODE_ENV` | Environment mode | `development` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Welcome message |
| GET | `/health` | Health check endpoint |
| GET | `/api/info` | Server information |

## 📝 Key Concepts

### Express Application
```javascript
const express = require('express');
const app = express();
```

### Middleware
```javascript
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
```

### Route Definition
```javascript
app.get('/path', (req, res) => {
  res.json({ message: 'Response' });
});
```

### Server Start
```javascript
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## 🎓 Difficulty Level

**Beginner** - This is the starting point for Express.js development.

## 📚 Further Reading

- [Express.js Official Documentation](https://expressjs.com/)
- [Node.js HTTP Module](https://nodejs.org/api/http.html)
