const express = require('express');
const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'JWT Authentication Demo',
    endpoints: {
      auth: '/api/auth',
      protected: '/api/protected',
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api', protectedRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      error: 'Invalid token',
    });
  }
  
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      error: 'Token expired',
    });
  }
  
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
