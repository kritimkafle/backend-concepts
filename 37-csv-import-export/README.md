# 37 - CSV Import/Export

## 🎯 What This Template Does

This template demonstrates CSV file handling - importing data from CSV files and exporting data to CSV format.

## 📚 When To Use It

- Bulk data import
- Report exports
- Data migration
- Spreadsheet integration
- User data exports

## 📦 Installation Steps

```bash
cd 37-csv-import-export
npm install
npm run dev
```

## 📝 Key Concepts

### Parse CSV
```javascript
const { parse } = require('csv-parse');

fs.createReadStream('data.csv')
  .pipe(parse({ columns: true }))
  .on('data', (row) => console.log(row));
```

### Generate CSV
```javascript
const { stringify } = require('csv-stringify/sync');

const csv = stringify(data, { header: true });
res.attachment('export.csv').send(csv);
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /import | Import CSV file |
| GET | /export/users | Export users as CSV |
| GET | /export/products | Export products as CSV |
| POST | /convert | Convert JSON to CSV |

## 🎓 Difficulty Level

**Beginner** - Common data operation.
