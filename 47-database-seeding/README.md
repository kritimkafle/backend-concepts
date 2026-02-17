# 47 - Database Seeding

## 🎯 What This Template Does

This template demonstrates database seeding - populating databases with initial or test data for development, testing, and demo environments.

## 📚 When To Use It

- Development environment setup
- Testing with consistent data
- Demo environments
- Initial data population
- Data migration

## 📦 Installation Steps

```bash
cd 47-database-seeding
npm install
npm run dev
# Run seeder
npm run seed
```

## 📝 Key Concepts

### Seed File Structure
```javascript
// seeds/users.js
module.exports = {
  name: 'users',
  data: [
    { id: 1, name: 'Admin', role: 'admin' },
    { id: 2, name: 'User', role: 'user' },
  ],
};
```

### Seeder Runner
```javascript
const seeders = ['users', 'products', 'orders'];

for (const seeder of seeders) {
  const { name, data } = require(`./seeds/${seeder}`);
  await db.insert(name, data);
  console.log(`Seeded ${data.length} ${name}`);
}
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /users | View seeded users |
| GET | /products | View seeded products |
| POST | /seed | Run seeders |
| DELETE | /seed | Clear all data |

## 🎓 Difficulty Level

**Beginner** - Essential for development.
