# 50 - Docker Containerization

## 🎯 What This Template Does

This template demonstrates Docker containerization for Node.js/Express applications with multi-stage builds, docker-compose, and production-ready configurations.

## 📚 When To Use It

- Consistent development environments
- Production deployments
- Microservices architecture
- CI/CD pipelines
- Scaling applications

## 📦 Installation Steps

```bash
cd 50-docker-containerization
# Build and run with Docker
docker build -t myapp .
docker run -p 3000:3000 myapp

# Or use docker-compose
docker-compose up
```

## 📝 Key Concepts

### Dockerfile
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "src/server.js"]
```

### Multi-stage Build
```dockerfile
# Build stage
FROM node:20 AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

# Production stage
FROM node:20-alpine
COPY --from=builder /app/dist ./dist
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | App info |
| GET | /health | Health check |
| GET | /env | Environment info |

## 🎓 Difficulty Level

**Intermediate** - Essential DevOps skill.
