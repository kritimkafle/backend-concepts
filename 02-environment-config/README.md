# 02 - Environment Configuration (dotenv)

## 🎯 What This Template Does

This template demonstrates how to manage environment variables using the `dotenv` package. It shows best practices for separating configuration from code and handling different environments (development, staging, production).

## 📚 When To Use It

- When you need to store sensitive configuration (API keys, database URLs)
- Managing different configurations for different environments
- Following the 12-factor app methodology
- Keeping secrets out of source control

## 🔧 How It Works Internally

1. **dotenv Loading**: Reads `.env` file and loads variables into `process.env`
2. **Config Module**: Centralizes and validates all environment variables
3. **Default Values**: Provides sensible defaults for non-sensitive config
4. **Validation**: Ensures required variables are present before starting

### Loading Process:
```
.env file → dotenv.config() → process.env → config module → application
```

## 📦 Installation Steps

```bash
# Navigate to template folder
cd 02-environment-config

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your values
# Then start the server
npm start
```

## 🔐 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NODE_ENV` | Environment mode | No | `development` |
| `PORT` | Server port | No | `3000` |
| `DATABASE_URL` | Database connection string | Yes | - |
| `API_KEY` | External API key | Yes | - |
| `JWT_SECRET` | JWT signing secret | Yes | - |
| `LOG_LEVEL` | Logging level | No | `info` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Welcome with env info |
| GET | `/config` | Safe config display |
| GET | `/health` | Health check |

## 📝 Key Concepts

### Loading Environment Variables
```javascript
require('dotenv').config();
```

### Centralized Config Module
```javascript
module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development'
};
```

### Validation Pattern
```javascript
const requiredEnvVars = ['DATABASE_URL', 'JWT_SECRET'];
requiredEnvVars.forEach(varName => {
  if (!process.env[varName]) {
    throw new Error(`Missing required env var: ${varName}`);
  }
});
```

## ⚠️ Security Best Practices

1. **Never commit `.env` files** - Add to `.gitignore`
2. **Use `.env.example`** - Document required variables without values
3. **Validate on startup** - Fail fast if required vars are missing
4. **Use different files per environment** - `.env.development`, `.env.production`
5. **Rotate secrets regularly** - Especially after team changes

## 🎓 Difficulty Level

**Beginner** - Essential knowledge for any backend developer.

## 📚 Further Reading

- [dotenv Documentation](https://github.com/motdotla/dotenv)
- [12-Factor App Config](https://12factor.net/config)
