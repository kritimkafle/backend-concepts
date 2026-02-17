const express = require('express');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'RBAC Authorization Demo',
    endpoints: {
      auth: '/api/auth',
      posts: '/api/posts',
      admin: '/api/admin',
    },
    testCredentials: {
      superAdmin: { email: 'admin@example.com', password: 'password123' },
      editor: { email: 'editor@example.com', password: 'password123' },
      user: { email: 'user@example.com', password: 'password123' },
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/admin', adminRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
