require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

// Sample data with soft delete fields
let items = [
  { id: 1, name: 'Item One', category: 'A', deletedAt: null, deletedBy: null },
  { id: 2, name: 'Item Two', category: 'B', deletedAt: null, deletedBy: null },
  { id: 3, name: 'Item Three', category: 'A', deletedAt: null, deletedBy: null },
  { id: 4, name: 'Deleted Item', category: 'C', deletedAt: '2024-01-15T10:00:00Z', deletedBy: 'user1' },
];

let nextId = 5;

// Helper to get user from request
const getUser = (req) => req.headers['x-user-id'] || 'system';

app.get('/', (req, res) => {
  res.json({
    message: 'Soft Deletes Pattern Demo',
    concept: 'Mark records as deleted instead of removing them',
    benefits: [
      'Data recovery',
      'Audit trail',
      'Referential integrity',
      'Undo functionality',
    ],
    endpoints: {
      'GET /items': 'List active items only',
      'GET /items?includeDeleted=true': 'Include soft-deleted items',
      'GET /items?onlyDeleted=true': 'Only deleted items',
      'GET /items/:id': 'Get item by ID',
      'POST /items': 'Create item',
      'PUT /items/:id': 'Update item',
      'DELETE /items/:id': 'Soft delete item',
      'POST /items/:id/restore': 'Restore deleted item',
      'DELETE /items/:id/permanent': 'Permanently delete (hard delete)',
    },
  });
});

// List items with filtering
app.get('/items', (req, res) => {
  const { includeDeleted, onlyDeleted, category } = req.query;
  
  let result = [...items];

  // Filter by deletion status
  if (onlyDeleted === 'true') {
    result = result.filter(item => item.deletedAt !== null);
  } else if (includeDeleted !== 'true') {
    // Default: exclude deleted
    result = result.filter(item => item.deletedAt === null);
  }

  // Filter by category
  if (category) {
    result = result.filter(item => item.category === category);
  }

  res.json({
    items: result,
    count: result.length,
    filters: {
      includeDeleted: includeDeleted === 'true',
      onlyDeleted: onlyDeleted === 'true',
      category: category || null,
    },
  });
});

// Get single item
app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.json({
    item,
    isDeleted: item.deletedAt !== null,
  });
});

// Create item
app.post('/items', (req, res) => {
  const { name, category } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'name required' });
  }

  const item = {
    id: nextId++,
    name,
    category: category || 'general',
    createdAt: new Date().toISOString(),
    deletedAt: null,
    deletedBy: null,
  };

  items.push(item);
  res.status(201).json({ item });
});

// Update item
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (item.deletedAt) {
    return res.status(400).json({ error: 'Cannot update deleted item. Restore it first.' });
  }

  const { name, category } = req.body;
  if (name) item.name = name;
  if (category) item.category = category;
  item.updatedAt = new Date().toISOString();

  res.json({ item });
});

// Soft delete
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (item.deletedAt) {
    return res.status(400).json({ error: 'Item already deleted' });
  }

  item.deletedAt = new Date().toISOString();
  item.deletedBy = getUser(req);

  res.json({
    message: 'Item soft deleted',
    item,
    hint: `Use POST /items/${id}/restore to recover`,
  });
});

// Restore soft-deleted item
app.post('/items/:id/restore', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (!item.deletedAt) {
    return res.status(400).json({ error: 'Item is not deleted' });
  }

  item.deletedAt = null;
  item.deletedBy = null;
  item.restoredAt = new Date().toISOString();
  item.restoredBy = getUser(req);

  res.json({
    message: 'Item restored',
    item,
  });
});

// Permanent delete (hard delete)
app.delete('/items/:id/permanent', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const [deleted] = items.splice(index, 1);

  res.json({
    message: 'Item permanently deleted',
    item: deleted,
    warning: 'This action cannot be undone',
  });
});

// Stats
app.get('/stats', (req, res) => {
  const active = items.filter(i => !i.deletedAt).length;
  const deleted = items.filter(i => i.deletedAt).length;

  res.json({
    total: items.length,
    active,
    deleted,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
