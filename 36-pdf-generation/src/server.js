require('dotenv').config();
const express = require('express');
const PDFDocument = require('pdfkit');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'PDF Generation Demo',
    endpoints: {
      'GET /pdf/simple': 'Generate simple PDF',
      'GET /pdf/invoice/:id': 'Generate invoice PDF',
      'POST /pdf/report': 'Generate custom report',
    },
  });
});

// Simple PDF
app.get('/pdf/simple', (req, res) => {
  const doc = new PDFDocument();

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'inline; filename=simple.pdf');

  doc.pipe(res);

  doc.fontSize(25).text('Hello World!', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text('This is a simple PDF generated with PDFKit.', { align: 'center' });
  doc.moveDown(2);
  doc.fontSize(10).fillColor('gray').text(`Generated: ${new Date().toISOString()}`, { align: 'center' });

  doc.end();
});

// Invoice PDF
app.get('/pdf/invoice/:id', (req, res) => {
  const invoiceId = req.params.id || 'INV-001';

  // Sample invoice data
  const invoice = {
    id: invoiceId,
    date: new Date().toLocaleDateString(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    customer: {
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St, City, Country',
    },
    items: [
      { description: 'Web Development', quantity: 40, price: 75 },
      { description: 'UI/UX Design', quantity: 20, price: 85 },
      { description: 'Consulting', quantity: 5, price: 150 },
    ],
  };

  const doc = new PDFDocument({ margin: 50 });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename=invoice-${invoiceId}.pdf`);

  doc.pipe(res);

  // Header
  doc.fontSize(20).text('INVOICE', { align: 'right' });
  doc.fontSize(10).text(`Invoice #: ${invoice.id}`, { align: 'right' });
  doc.text(`Date: ${invoice.date}`, { align: 'right' });
  doc.text(`Due: ${invoice.dueDate}`, { align: 'right' });

  doc.moveDown(2);

  // Company info
  doc.fontSize(14).text('Your Company Name');
  doc.fontSize(10).fillColor('gray').text('123 Business Ave, Suite 100');
  doc.text('contact@company.com');

  doc.moveDown();

  // Customer info
  doc.fillColor('black').fontSize(12).text('Bill To:');
  doc.fontSize(10).text(invoice.customer.name);
  doc.fillColor('gray').text(invoice.customer.email);
  doc.text(invoice.customer.address);

  doc.moveDown(2);

  // Table header
  const tableTop = doc.y;
  doc.fillColor('black').fontSize(10);
  doc.text('Description', 50, tableTop);
  doc.text('Qty', 280, tableTop);
  doc.text('Price', 350, tableTop);
  doc.text('Total', 450, tableTop);

  doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

  // Table rows
  let y = tableTop + 25;
  let subtotal = 0;

  invoice.items.forEach(item => {
    const total = item.quantity * item.price;
    subtotal += total;

    doc.text(item.description, 50, y);
    doc.text(item.quantity.toString(), 280, y);
    doc.text(`$${item.price.toFixed(2)}`, 350, y);
    doc.text(`$${total.toFixed(2)}`, 450, y);

    y += 20;
  });

  doc.moveTo(50, y).lineTo(550, y).stroke();

  // Totals
  y += 15;
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  doc.text('Subtotal:', 350, y);
  doc.text(`$${subtotal.toFixed(2)}`, 450, y);

  y += 15;
  doc.text('Tax (10%):', 350, y);
  doc.text(`$${tax.toFixed(2)}`, 450, y);

  y += 15;
  doc.fontSize(12).text('Total:', 350, y);
  doc.text(`$${total.toFixed(2)}`, 450, y);

  // Footer
  doc.fontSize(10).fillColor('gray').text(
    'Thank you for your business!',
    50,
    doc.page.height - 50,
    { align: 'center' }
  );

  doc.end();
});

// Custom report
app.post('/pdf/report', (req, res) => {
  const { title = 'Report', sections = [] } = req.body;

  const doc = new PDFDocument();

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename=report.pdf`);

  doc.pipe(res);

  // Title
  doc.fontSize(24).text(title, { align: 'center' });
  doc.moveDown();
  doc.fontSize(10).fillColor('gray').text(`Generated: ${new Date().toISOString()}`, { align: 'center' });
  doc.moveDown(2);

  // Sections
  sections.forEach(section => {
    doc.fillColor('black').fontSize(16).text(section.heading || 'Section');
    doc.moveDown(0.5);
    doc.fontSize(11).text(section.content || '');
    doc.moveDown(1.5);
  });

  doc.end();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
