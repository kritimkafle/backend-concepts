# 13 - Logging (Winston + Morgan)

## 🎯 What This Template Does

This template demonstrates professional logging using Winston (application logging) and Morgan (HTTP request logging). It covers log levels, formats, transports, and log rotation.

## 📚 When To Use It

- Production applications requiring audit trails
- Debugging and troubleshooting
- Performance monitoring
- Security incident tracking

## 🔧 How It Works Internally

1. **Winston**: Flexible logging library with multiple transports
2. **Morgan**: HTTP request logging middleware
3. **Log Levels**: error, warn, info, http, debug
4. **Transports**: Console, file, external services

### Log Flow:
```
Application Event → Winston Logger → Transports → Console/Files/External
HTTP Request → Morgan → Winston → Transports
```

## 📦 Installation Steps

```bash
cd 13-logging-winston-morgan
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `LOG_LEVEL` | Minimum log level | `debug` |
| `NODE_ENV` | Environment | `development` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Home (logged) |
| GET | `/api/test` | Test endpoint |
| POST | `/api/error` | Trigger error log |

## 📝 Key Concepts

### Winston Logger Setup
```javascript
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});
```

### Using Logger
```javascript
logger.info('User logged in', { userId: 123 });
logger.error('Database error', { error: err.message });
```

### Morgan with Winston
```javascript
app.use(morgan('combined', { stream: winstonStream }));
```

## 🎓 Difficulty Level

**Intermediate** - Essential for production applications.
