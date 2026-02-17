# 14 - File Uploads (Multer)

## 🎯 What This Template Does

This template demonstrates file upload handling using Multer middleware. It covers single/multiple file uploads, file validation, storage strategies, and cloud upload integration patterns.

## 📚 When To Use It

- User profile photo uploads
- Document management systems
- Image galleries
- File sharing features

## 🔧 How It Works Internally

1. **Multer Middleware**: Parses multipart/form-data
2. **Storage Engine**: Disk storage or memory storage
3. **File Filter**: Validates file types
4. **Limits**: Controls file size and count

### Upload Flow:
```
Client (FormData) → Multer → Storage Engine → Disk/Memory → Handler
```

## 📦 Installation Steps

```bash
cd 14-file-uploads-multer
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `UPLOAD_PATH` | Upload directory | `./uploads` |
| `MAX_FILE_SIZE` | Max file size (bytes) | `5242880` (5MB) |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload/single` | Upload single file |
| POST | `/api/upload/multiple` | Upload multiple files |
| POST | `/api/upload/avatar` | Upload avatar with resize |
| GET | `/uploads/:filename` | Serve uploaded file |

## 📝 Key Concepts

### Basic Multer Setup
```javascript
const multer = require('multer');

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images allowed'));
    }
  }
});
```

### Using Upload Middleware
```javascript
router.post('/avatar', upload.single('avatar'), (req, res) => {
  res.json({ file: req.file });
});
```

## 🎓 Difficulty Level

**Intermediate** - Common requirement for web applications.
