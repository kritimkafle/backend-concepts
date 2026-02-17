require('dotenv').config();
const app = require('./app');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Create uploads directory if it doesn't exist
const uploadsDir = process.env.UPLOAD_PATH || './uploads';
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log(`📁 Created uploads directory: ${uploadsDir}`);
}

app.listen(PORT, () => {
  console.log(`🚀 File Upload API running on http://localhost:${PORT}`);
});
