# 33 - Pagination Patterns

## 🎯 What This Template Does

This template demonstrates various pagination patterns: offset-based, cursor-based, and keyset pagination for efficient data retrieval.

## 📚 When To Use It

- Listing large datasets
- Infinite scroll implementations
- Table data with page navigation
- API responses with many records

## 📦 Installation Steps

```bash
cd 33-pagination-patterns
npm install
npm run dev
```

## 📝 Key Concepts

### Offset Pagination
```javascript
// Simple but can be slow for large offsets
const page = 2, limit = 10;
const offset = (page - 1) * limit;
// SELECT * FROM items LIMIT 10 OFFSET 10
```

### Cursor Pagination
```javascript
// Better for real-time data and infinite scroll
const cursor = 'abc123'; // Last item ID
// SELECT * FROM items WHERE id > cursor LIMIT 10
```

### Keyset Pagination
```javascript
// Most efficient for large datasets
const lastCreatedAt = '2024-01-01';
const lastId = 100;
// WHERE (created_at, id) > (lastCreatedAt, lastId)
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /items/offset?page=1&limit=10 | Offset pagination |
| GET | /items/cursor?cursor=xxx&limit=10 | Cursor pagination |
| GET | /items/keyset?lastId=100&limit=10 | Keyset pagination |

## 🎓 Difficulty Level

**Intermediate** - Essential for scalable APIs.
