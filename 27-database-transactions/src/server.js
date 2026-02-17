require('dotenv').config();
const express = require('express');
const TransactionService = require('./services/transactionService');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Database Transactions Demo',
    endpoints: {
      'GET /state': 'View current state',
      'POST /transfer': 'Transfer money between accounts',
      'POST /order': 'Create order with inventory update',
      'POST /reset': 'Reset demo data',
    },
  });
});

app.get('/state', (req, res) => {
  res.json({ success: true, data: TransactionService.getState() });
});

app.post('/transfer', async (req, res) => {
  try {
    const { fromId, toId, amount } = req.body;
    const result = await TransactionService.transferMoney(fromId, toId, amount);
    res.json(result);
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

app.post('/order', async (req, res) => {
  try {
    const { customerId, items } = req.body;
    const result = await TransactionService.createOrderWithInventory(customerId, items);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

app.post('/reset', (req, res) => {
  TransactionService.reset();
  res.json({ success: true, message: 'State reset' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
