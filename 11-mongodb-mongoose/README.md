# 11 - MongoDB + Mongoose

## 🎯 What This Template Does

This template demonstrates MongoDB integration using Mongoose ODM (Object Document Mapper). It covers schema design, model creation, CRUD operations, and advanced querying.

## 📚 When To Use It

- Building applications with NoSQL databases
- When you need flexible schema design
- Applications with hierarchical or nested data
- Rapid prototyping

## 🔧 How It Works Internally

1. **Connection**: Mongoose connects to MongoDB server
2. **Schema**: Define document structure with types and validation
3. **Model**: Compiled schema for interacting with collection
4. **Operations**: CRUD via model methods (find, save, update, delete)

### Data Flow:
```
Mongoose Model → Query → MongoDB Driver → MongoDB Server → Documents
```

## 📦 Installation Steps

```bash
cd 11-mongodb-mongoose
npm install

# Start MongoDB locally or use MongoDB Atlas
# Update MONGODB_URI in .env

npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/myapp` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List users with filters |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## 📝 Key Concepts

### Schema Definition
```javascript
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true },
  age: { type: Number, min: 0 },
  createdAt: { type: Date, default: Date.now }
});
```

### CRUD Operations
```javascript
// Create
const user = await User.create({ name, email });

// Read
const users = await User.find({ age: { $gte: 18 } });
const user = await User.findById(id);

// Update
await User.findByIdAndUpdate(id, { name: 'New Name' });

// Delete
await User.findByIdAndDelete(id);
```

## 🎓 Difficulty Level

**Intermediate** - Essential for NoSQL database work.
