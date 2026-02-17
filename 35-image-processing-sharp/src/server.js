require('dotenv').config();
const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '../uploads');
const outputDir = path.join(__dirname, '../output');
[uploadDir, outputDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Multer config for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    cb(null, allowed.includes(file.mimetype));
  },
});

app.get('/', (req, res) => {
  res.json({
    message: 'Image Processing with Sharp',
    endpoints: {
      'POST /resize': 'Resize image (multipart: image, width, height)',
      'POST /convert': 'Convert format (multipart: image, format)',
      'POST /thumbnail': 'Generate thumbnail (multipart: image)',
      'POST /optimize': 'Optimize image (multipart: image, quality)',
      'POST /watermark': 'Add text watermark (multipart: image, text)',
    },
    supportedFormats: ['jpeg', 'png', 'webp', 'avif', 'gif'],
  });
});

// Resize image
app.post('/resize', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const width = parseInt(req.body.width) || 300;
    const height = parseInt(req.body.height) || 300;
    const fit = req.body.fit || 'cover'; // cover, contain, fill, inside, outside

    const processedImage = await sharp(req.file.buffer)
      .resize(width, height, { fit })
      .toBuffer();

    const metadata = await sharp(processedImage).metadata();

    res.set('Content-Type', `image/${metadata.format}`);
    res.set('X-Image-Width', metadata.width);
    res.set('X-Image-Height', metadata.height);
    res.send(processedImage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Convert format
app.post('/convert', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const format = req.body.format || 'webp';
    const quality = parseInt(req.body.quality) || 80;

    let processor = sharp(req.file.buffer);

    switch (format) {
      case 'jpeg':
      case 'jpg':
        processor = processor.jpeg({ quality });
        break;
      case 'png':
        processor = processor.png({ compressionLevel: 9 });
        break;
      case 'webp':
        processor = processor.webp({ quality });
        break;
      case 'avif':
        processor = processor.avif({ quality });
        break;
      default:
        return res.status(400).json({ error: 'Unsupported format' });
    }

    const processedImage = await processor.toBuffer();
    const metadata = await sharp(processedImage).metadata();

    res.set('Content-Type', `image/${format === 'jpg' ? 'jpeg' : format}`);
    res.set('X-Original-Size', req.file.size);
    res.set('X-Processed-Size', processedImage.length);
    res.send(processedImage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate thumbnail
app.post('/thumbnail', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const size = parseInt(req.body.size) || 150;

    const thumbnail = await sharp(req.file.buffer)
      .resize(size, size, { fit: 'cover', position: 'center' })
      .jpeg({ quality: 80 })
      .toBuffer();

    res.set('Content-Type', 'image/jpeg');
    res.send(thumbnail);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Optimize image
app.post('/optimize', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const quality = parseInt(req.body.quality) || 80;
    const originalSize = req.file.size;

    const optimized = await sharp(req.file.buffer)
      .webp({ quality, effort: 6 })
      .toBuffer();

    const savings = ((originalSize - optimized.length) / originalSize * 100).toFixed(2);

    res.set('Content-Type', 'image/webp');
    res.set('X-Original-Size', originalSize);
    res.set('X-Optimized-Size', optimized.length);
    res.set('X-Savings-Percent', savings);
    res.send(optimized);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get image metadata
app.post('/metadata', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const metadata = await sharp(req.file.buffer).metadata();

    res.json({
      format: metadata.format,
      width: metadata.width,
      height: metadata.height,
      channels: metadata.channels,
      hasAlpha: metadata.hasAlpha,
      size: req.file.size,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
