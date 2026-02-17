# 34 - Search and Filtering

## 🎯 What This Template Does

This template demonstrates building robust search and filtering APIs with query parameters, sorting, and field selection.

## 📚 When To Use It

- Product catalogs
- User directories
- Search functionality
- Data exploration APIs

## 📦 Installation Steps

```bash
cd 34-search-filtering
npm install
npm run dev
```

## 📝 Key Concepts

### Query Parameters
```javascript
// Filter by field
GET /products?category=electronics

// Search
GET /products?search=laptop

// Sort
GET /products?sort=price&order=asc

// Field selection
GET /products?fields=id,name,price

// Range filter
GET /products?minPrice=100&maxPrice=500
```

### Building Dynamic Filters
```javascript
let results = products;

if (req.query.category) {
  results = results.filter(p => p.category === req.query.category);
}

if (req.query.search) {
  results = results.filter(p => 
    p.name.toLowerCase().includes(req.query.search.toLowerCase())
  );
}
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /products | List with filters |
| GET | /products?search=term | Full-text search |
| GET | /products?category=x | Filter by category |
| GET | /products?sort=price | Sort results |

## 🎓 Difficulty Level

**Intermediate** - Core API functionality.
