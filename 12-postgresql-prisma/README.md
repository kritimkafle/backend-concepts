# 12 - PostgreSQL + Prisma

## 🎯 What This Template Does

This template demonstrates PostgreSQL integration using Prisma ORM. It covers schema design, migrations, type-safe queries, and relationships.

## 📚 When To Use It

- Building applications with relational databases
- When you need strong data consistency (ACID)
- Complex queries with joins and transactions
- Type-safe database operations

## 🔧 How It Works Internally

1. **Schema Definition**: Define models in `schema.prisma`
2. **Migration**: Generate and apply database migrations
3. **Client Generation**: Generate type-safe client from schema
4. **Queries**: Use Prisma Client for database operations

### Prisma Workflow:
```
schema.prisma → prisma migrate → prisma generate → Prisma Client → Database
```

## 📦 Installation Steps

```bash
cd 12-postgresql-prisma
npm install

# Set DATABASE_URL in .env
# Initialize Prisma
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate

npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/mydb` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List users |
| GET | `/api/users/:id` | Get user with posts |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |
| POST | `/api/posts` | Create post |

## 📝 Key Concepts

### Prisma Schema
```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  posts     Post[]
  createdAt DateTime @default(now())
}
```

### CRUD Operations
```javascript
// Create
const user = await prisma.user.create({
  data: { email, name }
});

// Read with relations
const user = await prisma.user.findUnique({
  where: { id },
  include: { posts: true }
});

// Update
await prisma.user.update({
  where: { id },
  data: { name: 'New Name' }
});

// Delete
await prisma.user.delete({ where: { id } });
```

## 🎓 Difficulty Level

**Intermediate** - Modern approach to SQL databases.
