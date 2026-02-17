require('dotenv').config();
const express = require('express');
const multer = require('multer');
const { parse } = require('csv-parse');
const { stringify } = require('csv-stringify/sync');

const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

// Sample data
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', createdAt: '2024-01-01' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', createdAt: '2024-01-15' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', createdAt: '2024-02-01' },
];

const products = [
  { id: 1, name: 'Laptop', category: 'electronics', price: 999.99, stock: 50 },
  { id: 2, name: 'Mouse', category: 'electronics', price: 29.99, stock: 200 },
  { id: 3, name: 'Desk Chair', category: 'furniture', price: 299.99, stock: 30 },
];

// Imported data storage
let importedData = [];

app.get('/', (req, res) => {
  res.json({
    message: 'CSV Import/Export Demo',
    endpoints: {
      'POST /import': 'Import CSV file (multipart form: file)',
      'GET /export/users': 'Export users as CSV',
      'GET /export/products': 'Export products as CSV',
      'POST /convert': 'Convert JSON array to CSV',
      'GET /imported': 'View imported data',
    },
    sampleCSV: 'name,email,role\\nJohn Doe,john@example.com,admin',
  });
});

// Import CSV
app.post('/import', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const csvContent = req.file.buffer.toString();
    const records = [];

    const parser = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });

    for await (const record of parser) {
      records.push(record);
    }

    importedData = records;

    res.json({
      success: true,
      message: `Imported ${records.length} records`,
      columns: records.length > 0 ? Object.keys(records[0]) : [],
      preview: records.slice(0, 5),
      total: records.length,
    });
  } catch (error) {
    res.status(400).json({ error: `Parse error: ${error.message}` });
  }
});

// View imported data
app.get('/imported', (req, res) => {
  res.json({
    total: importedData.length,
    data: importedData,
  });
});

// Export users as CSV
app.get('/export/users', (req, res) => {
  const csv = stringify(users, {
    header: true,
    columns: ['id', 'name', 'email', 'role', 'createdAt'],
  });

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=users.csv');
  res.send(csv);
});

// Export products as CSV
app.get('/export/products', (req, res) => {
  const csv = stringify(products, {
    header: true,
    columns: ['id', 'name', 'category', 'price', 'stock'],
  });

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=products.csv');
  res.send(csv);
});

// Convert JSON to CSV
app.post('/convert', (req, res) => {
  try {
    const { data, filename = 'export.csv' } = req.body;

    if (!Array.isArray(data) || data.length === 0) {
      return res.status(400).json({ error: 'Data must be a non-empty array' });
    }

    const csv = stringify(data, { header: true });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
    res.send(csv);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Export with custom columns
app.post('/export/custom', (req, res) => {
  try {
    const { data, columns, filename = 'export.csv' } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({ error: 'Data must be an array' });
    }

    const csv = stringify(data, {
      header: true,
      columns: columns || undefined,
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
    res.send(csv);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
