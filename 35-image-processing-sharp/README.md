# 35 - Image Processing with Sharp

## 🎯 What This Template Does

This template demonstrates server-side image processing using Sharp for resizing, cropping, format conversion, and optimization.

## 📚 When To Use It

- Thumbnail generation
- Image optimization
- Format conversion (WebP, AVIF)
- Adding watermarks
- Profile picture processing

## 📦 Installation Steps

```bash
cd 35-image-processing-sharp
npm install
npm run dev
```

## 📝 Key Concepts

### Resize Image
```javascript
const sharp = require('sharp');

await sharp(inputBuffer)
  .resize(300, 300)
  .toBuffer();
```

### Convert Format
```javascript
await sharp(inputBuffer)
  .webp({ quality: 80 })
  .toBuffer();
```

### Multiple Operations
```javascript
await sharp(inputBuffer)
  .resize(800, 600, { fit: 'cover' })
  .blur(0.5)
  .sharpen()
  .webp({ quality: 85 })
  .toFile('output.webp');
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /upload | Upload and process image |
| POST | /resize | Resize uploaded image |
| POST | /convert | Convert image format |
| POST | /thumbnail | Generate thumbnail |

## 🎓 Difficulty Level

**Intermediate** - Common for media handling.
