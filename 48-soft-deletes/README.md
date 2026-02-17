# 48 - Soft Deletes

## 🎯 What This Template Does

This template demonstrates the soft delete pattern - marking records as deleted instead of actually removing them, allowing data recovery and audit trails.

## 📚 When To Use It

- Data recovery requirements
- Audit trail preservation
- Referential integrity
- Legal compliance (data retention)
- Undo functionality

## 📦 Installation Steps

```bash
cd 48-soft-deletes
npm install
npm run dev
```

## 📝 Key Concepts

### Soft Delete Schema
```javascript
const record = {
  id: 1,
  name: 'Item',
  deletedAt: null, // null = active, Date = soft deleted
  deletedBy: null,
};
```

### Query Filtering
```javascript
// Active records only
const active = items.filter(i => !i.deletedAt);

// Include deleted
const all = items; // No filter

// Only deleted
const deleted = items.filter(i => i.deletedAt);
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /items | List active items |
| GET | /items?includeDeleted=true | Include deleted |
| DELETE | /items/:id | Soft delete item |
| POST | /items/:id/restore | Restore item |
| DELETE | /items/:id/permanent | Hard delete |

## 🎓 Difficulty Level

**Beginner** - Common data pattern.
