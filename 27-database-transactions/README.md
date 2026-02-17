# 27 - Database Transactions

## 🎯 What This Template Does

This template demonstrates database transaction handling with rollback capabilities, ensuring data consistency across multiple operations.

## 📚 When To Use It

- Financial operations (transfers, payments)
- Order processing with inventory updates
- Multi-table updates requiring atomicity
- Any operation needing ACID compliance

## 🔧 How It Works Internally

1. **Begin Transaction**: Start atomic operation
2. **Execute Queries**: Perform multiple operations
3. **Commit/Rollback**: Complete or revert all changes
4. **Error Handling**: Automatic rollback on failure

## 📦 Installation Steps

```bash
cd 27-database-transactions
npm install
npm run dev
```

## 📝 Key Concepts

### Transaction Pattern
```javascript
const transaction = await db.beginTransaction();
try {
  await db.query('UPDATE accounts SET balance = balance - 100 WHERE id = 1', { transaction });
  await db.query('UPDATE accounts SET balance = balance + 100 WHERE id = 2', { transaction });
  await transaction.commit();
} catch (error) {
  await transaction.rollback();
  throw error;
}
```

## 🎓 Difficulty Level

**Advanced** - Critical for data integrity.
