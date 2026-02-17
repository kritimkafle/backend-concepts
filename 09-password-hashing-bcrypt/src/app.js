const express = require('express');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Bcrypt Password Hashing Demo',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      changePassword: 'POST /api/auth/change-password',
    },
  });
});

app.use('/api/auth', authRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
