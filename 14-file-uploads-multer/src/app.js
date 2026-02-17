const express = require('express');
const path = require('path');
const uploadRoutes = require('./routes/uploadRoutes');
const { UPLOAD_PATH } = require('./config/upload');

const app = express();

app.use(express.json());

// Serve uploaded files statically
app.use('/uploads', express.static(path.resolve(UPLOAD_PATH)));

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'File Upload Demo',
    endpoints: {
      single: 'POST /api/upload/single (field: file)',
      multiple: 'POST /api/upload/multiple (field: files, max 5)',
      document: 'POST /api/upload/document (field: document)',
      memory: 'POST /api/upload/memory (field: file)',
      fields: 'POST /api/upload/fields (fields: avatar, gallery, document)',
      delete: 'DELETE /api/upload/:filename',
      serve: 'GET /uploads/:path/:filename',
    },
    maxFileSize: `${parseInt(process.env.MAX_FILE_SIZE || 5242880) / 1024 / 1024}MB`,
  });
});

app.use('/api/upload', uploadRoutes);

// Multer error handler
app.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      error: 'File too large',
      maxSize: `${parseInt(process.env.MAX_FILE_SIZE || 5242880) / 1024 / 1024}MB`,
    });
  }
  
  if (err.code === 'LIMIT_FILE_COUNT') {
    return res.status(400).json({
      success: false,
      error: 'Too many files',
    });
  }
  
  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({
      success: false,
      error: `Unexpected field name: ${err.field}`,
    });
  }
  
  if (err.message) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }
  
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  });
});

module.exports = app;
