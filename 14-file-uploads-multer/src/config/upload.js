/**
 * Multer Upload Configuration
 * 
 * Configures file upload handling with various options
 */

const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const UPLOAD_PATH = process.env.UPLOAD_PATH || './uploads';
const MAX_FILE_SIZE = parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024; // 5MB

// ===========================================
// STORAGE CONFIGURATIONS
// ===========================================

/**
 * Disk Storage - Saves files to disk with custom filename
 */
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Organize files by type
    let folder = UPLOAD_PATH;
    
    if (file.mimetype.startsWith('image/')) {
      folder = path.join(UPLOAD_PATH, 'images');
    } else if (file.mimetype.startsWith('video/')) {
      folder = path.join(UPLOAD_PATH, 'videos');
    } else if (file.mimetype === 'application/pdf') {
      folder = path.join(UPLOAD_PATH, 'documents');
    }
    
    // Create directory if it doesn't exist
    const fs = require('fs');
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
    }
    
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    // Generate unique filename: uuid-timestamp.extension
    const uniqueSuffix = `${uuidv4()}-${Date.now()}`;
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

/**
 * Memory Storage - Keeps files in memory as Buffer
 * Useful when you need to process files before saving
 */
const memoryStorage = multer.memoryStorage();

// ===========================================
// FILE FILTERS
// ===========================================

/**
 * Image file filter
 */
const imageFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type. Allowed types: ${allowedTypes.join(', ')}`), false);
  }
};

/**
 * Document file filter
 */
const documentFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid document type'), false);
  }
};

/**
 * General file filter (images and documents)
 */
const generalFilter = (req, file, cb) => {
  const allowedTypes = [
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'application/pdf',
    'text/plain',
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('File type not allowed'), false);
  }
};

// ===========================================
// MULTER INSTANCES
// ===========================================

/**
 * Single image upload
 */
const uploadImage = multer({
  storage: diskStorage,
  fileFilter: imageFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

/**
 * Multiple images upload (max 5)
 */
const uploadImages = multer({
  storage: diskStorage,
  fileFilter: imageFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 5,
  },
});

/**
 * Document upload
 */
const uploadDocument = multer({
  storage: diskStorage,
  fileFilter: documentFilter,
  limits: {
    fileSize: MAX_FILE_SIZE * 2, // 10MB for documents
  },
});

/**
 * General file upload (to memory for processing)
 */
const uploadToMemory = multer({
  storage: memoryStorage,
  fileFilter: generalFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

/**
 * Multiple field uploads
 */
const uploadFields = multer({
  storage: diskStorage,
  fileFilter: generalFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
}).fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'gallery', maxCount: 5 },
  { name: 'document', maxCount: 1 },
]);

module.exports = {
  uploadImage,
  uploadImages,
  uploadDocument,
  uploadToMemory,
  uploadFields,
  UPLOAD_PATH,
};
