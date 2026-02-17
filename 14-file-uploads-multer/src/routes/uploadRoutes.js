const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const {
  uploadImage,
  uploadImages,
  uploadDocument,
  uploadToMemory,
  uploadFields,
  UPLOAD_PATH,
} = require('../config/upload');

/**
 * POST /api/upload/single
 * Upload a single image
 */
router.post('/single', uploadImage.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: 'No file uploaded',
    });
  }
  
  res.json({
    success: true,
    message: 'File uploaded successfully',
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      url: `/uploads/${path.basename(req.file.path)}`,
    },
  });
});

/**
 * POST /api/upload/multiple
 * Upload multiple images (max 5)
 */
router.post('/multiple', uploadImages.array('files', 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      error: 'No files uploaded',
    });
  }
  
  const files = req.files.map(file => ({
    filename: file.filename,
    originalName: file.originalname,
    mimetype: file.mimetype,
    size: file.size,
    url: `/uploads/images/${file.filename}`,
  }));
  
  res.json({
    success: true,
    message: `${files.length} files uploaded successfully`,
    data: files,
  });
});

/**
 * POST /api/upload/document
 * Upload a document
 */
router.post('/document', uploadDocument.single('document'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: 'No document uploaded',
    });
  }
  
  res.json({
    success: true,
    message: 'Document uploaded successfully',
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/documents/${req.file.filename}`,
    },
  });
});

/**
 * POST /api/upload/memory
 * Upload to memory (for processing)
 */
router.post('/memory', uploadToMemory.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: 'No file uploaded',
    });
  }
  
  // File is available as req.file.buffer
  // You can process it here (resize, convert, etc.)
  
  res.json({
    success: true,
    message: 'File received in memory',
    data: {
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      bufferLength: req.file.buffer.length,
    },
  });
});

/**
 * POST /api/upload/fields
 * Upload multiple fields at once
 */
router.post('/fields', (req, res, next) => {
  uploadFields(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        error: err.message,
      });
    }
    
    const result = {};
    
    if (req.files.avatar) {
      result.avatar = {
        filename: req.files.avatar[0].filename,
        url: `/uploads/images/${req.files.avatar[0].filename}`,
      };
    }
    
    if (req.files.gallery) {
      result.gallery = req.files.gallery.map(f => ({
        filename: f.filename,
        url: `/uploads/images/${f.filename}`,
      }));
    }
    
    if (req.files.document) {
      result.document = {
        filename: req.files.document[0].filename,
        url: `/uploads/documents/${req.files.document[0].filename}`,
      };
    }
    
    res.json({
      success: true,
      message: 'Files uploaded successfully',
      data: result,
    });
  });
});

/**
 * DELETE /api/upload/:filename
 * Delete an uploaded file
 */
router.delete('/:filename', (req, res) => {
  const { filename } = req.params;
  
  // Search in all subdirectories
  const dirs = ['images', 'videos', 'documents', ''];
  
  for (const dir of dirs) {
    const filePath = path.join(UPLOAD_PATH, dir, filename);
    
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return res.json({
        success: true,
        message: 'File deleted successfully',
      });
    }
  }
  
  res.status(404).json({
    success: false,
    error: 'File not found',
  });
});

module.exports = router;
