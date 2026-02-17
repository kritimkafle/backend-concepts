require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

// Generate sample data
const items = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Item ${i + 1}`,
  createdAt: new Date(Date.now() - i * 1000 * 60 * 60).toISOString(),
  category: ['electronics', 'clothing', 'books'][i % 3],
}));

app.get('/', (req, res) => {
  res.json({
    message: 'Pagination Patterns Demo',
    totalItems: items.length,
    patterns: {
      offset: 'GET /items/offset?page=1&limit=10',
      cursor: 'GET /items/cursor?cursor=<id>&limit=10',
      keyset: 'GET /items/keyset?lastId=<id>&limit=10',
    },
  });
});

// 1. OFFSET PAGINATION
// Simple but inefficient for large offsets
app.get('/items/offset', (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const offset = (page - 1) * limit;

  const paginatedItems = items.slice(offset, offset + limit);
  const totalPages = Math.ceil(items.length / limit);

  res.json({
    type: 'offset',
    meta: {
      currentPage: page,
      perPage: limit,
      totalItems: items.length,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
    links: {
      self: `/items/offset?page=${page}&limit=${limit}`,
      first: `/items/offset?page=1&limit=${limit}`,
      last: `/items/offset?page=${totalPages}&limit=${limit}`,
      next: page < totalPages ? `/items/offset?page=${page + 1}&limit=${limit}` : null,
      prev: page > 1 ? `/items/offset?page=${page - 1}&limit=${limit}` : null,
    },
    data: paginatedItems,
  });
});

// 2. CURSOR PAGINATION
// Better for real-time data, prevents issues with data changes
app.get('/items/cursor', (req, res) => {
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const cursor = req.query.cursor;

  let startIndex = 0;
  if (cursor) {
    const cursorIndex = items.findIndex(item => item.id === parseInt(cursor));
    startIndex = cursorIndex >= 0 ? cursorIndex + 1 : 0;
  }

  const paginatedItems = items.slice(startIndex, startIndex + limit);
  const hasMore = startIndex + limit < items.length;
  const nextCursor = hasMore ? paginatedItems[paginatedItems.length - 1]?.id : null;

  res.json({
    type: 'cursor',
    meta: {
      limit,
      hasMore,
      nextCursor,
    },
    links: {
      self: `/items/cursor?${cursor ? `cursor=${cursor}&` : ''}limit=${limit}`,
      next: nextCursor ? `/items/cursor?cursor=${nextCursor}&limit=${limit}` : null,
    },
    data: paginatedItems,
  });
});

// 3. KEYSET PAGINATION
// Most efficient for sorted data
app.get('/items/keyset', (req, res) => {
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const lastId = parseInt(req.query.lastId) || 0;

  // Filter items where id > lastId
  const filteredItems = items.filter(item => item.id > lastId);
  const paginatedItems = filteredItems.slice(0, limit);
  const hasMore = filteredItems.length > limit;
  const lastItem = paginatedItems[paginatedItems.length - 1];

  res.json({
    type: 'keyset',
    meta: {
      limit,
      hasMore,
      lastId: lastItem?.id || null,
    },
    links: {
      self: `/items/keyset?${lastId ? `lastId=${lastId}&` : ''}limit=${limit}`,
      next: hasMore && lastItem ? `/items/keyset?lastId=${lastItem.id}&limit=${limit}` : null,
    },
    data: paginatedItems,
  });
});

// Comparison endpoint
app.get('/compare', (req, res) => {
  res.json({
    comparison: {
      offset: {
        pros: ['Simple to implement', 'Random access (jump to page 50)'],
        cons: ['Slow for large offsets', 'Inconsistent with data changes'],
        useCase: 'Admin panels, small datasets',
      },
      cursor: {
        pros: ['Consistent with data changes', 'Good for infinite scroll'],
        cons: ['No random access', 'More complex implementation'],
        useCase: 'Social feeds, real-time data',
      },
      keyset: {
        pros: ['Most performant', 'Scales well'],
        cons: ['Requires sorted, indexed column', 'No random access'],
        useCase: 'Large datasets, high-performance APIs',
      },
    },
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
