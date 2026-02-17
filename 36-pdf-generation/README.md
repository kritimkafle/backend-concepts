# 36 - PDF Generation

## 🎯 What This Template Does

This template demonstrates server-side PDF generation using PDFKit for creating invoices, reports, and documents.

## 📚 When To Use It

- Invoice generation
- Report exports
- Certificate creation
- Document automation
- Receipts

## 📦 Installation Steps

```bash
cd 36-pdf-generation
npm install
npm run dev
```

## 📝 Key Concepts

### Basic PDF
```javascript
const PDFDocument = require('pdfkit');

const doc = new PDFDocument();
doc.pipe(res);

doc.fontSize(25).text('Hello World!', 100, 100);
doc.end();
```

### Adding Content
```javascript
// Text
doc.text('Regular text');

// Styled text
doc.fontSize(20).fillColor('blue').text('Styled text');

// Images
doc.image('logo.png', { width: 100 });

// Tables (manual)
doc.text('Item').text('Price');
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /pdf/simple | Generate simple PDF |
| POST | /pdf/invoice | Generate invoice PDF |
| POST | /pdf/report | Generate report PDF |

## 🎓 Difficulty Level

**Intermediate** - Common business requirement.
