# Backend Templates Collection

A comprehensive collection of Node.js + Express.js backend templates covering development from beginner to advanced level.

## 📚 Template Overview

### 🟢 Beginner Level (Templates 01-05)
| # | Template | Description |
|---|----------|-------------|
| 01 | Express Server Setup | Basic Express.js server configuration |
| 02 | Environment Configuration | Managing environment variables with dotenv |
| 03 | Basic Routing | Route organization and best practices |
| 04 | Middleware Basics | Understanding and creating middleware |
| 05 | Error Handling | Global error handling middleware |

### 🟡 Intermediate Level (Templates 06-14)
| # | Template | Description |
|---|----------|-------------|
| 06 | MVC Architecture | Model-View-Controller pattern |
| 07 | REST API Structure | RESTful API design principles |
| 08 | Input Validation (Zod) | Request validation with Zod |
| 09 | Password Hashing (bcrypt) | Secure password hashing |
| 10 | JWT Authentication | Token-based authentication |
| 11 | MongoDB + Mongoose | NoSQL database integration |
| 12 | PostgreSQL + Prisma | SQL database with Prisma ORM |
| 13 | Logging (Winston/Morgan) | Application logging |
| 14 | File Uploads (Multer) | Handling file uploads |

### 🔴 Advanced Level (Templates 15-24)
| # | Template | Description |
|---|----------|-------------|
| 15 | Authorization (RBAC) | Role-Based Access Control |
| 16 | Rate Limiting | API rate limiting protection |
| 17 | Caching (Redis) | Redis caching strategies |
| 18 | Email Service (Nodemailer) | Sending emails |
| 19 | Background Jobs (Bull) | Queue-based job processing |
| 20 | API Documentation (Swagger) | OpenAPI documentation |
| 21 | Security (Helmet/CORS) | Security best practices |
| 22 | Testing (Jest/Supertest) | Unit and integration testing |
| 23 | Authentication (Clerk) | Third-party auth with Clerk |
| 24 | Payments (Stripe) | Payment processing integration |

## 🚀 Getting Started

1. Navigate to the template folder you want to use
2. Read the README.md for detailed instructions
3. Copy the template to your project
4. Install dependencies with `npm install`
5. Configure environment variables
6. Start developing!

## 📁 Folder Structure

Each template follows this structure:
```
template-name/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Data models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions
│   └── app.js           # Express app setup
├── .env.example         # Environment variables template
├── package.json         # Dependencies
└── README.md            # Documentation
```

## 💡 Best Practices

- Always use environment variables for sensitive data
- Implement proper error handling
- Use async/await for asynchronous operations
- Follow the Single Responsibility Principle
- Write tests for critical functionality
- Document your API endpoints

## 📝 License

MIT License - Feel free to use these templates in your projects.
