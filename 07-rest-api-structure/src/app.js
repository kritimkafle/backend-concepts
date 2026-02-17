const express = require('express');
const apiV1Routes = require('./routes/v1');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const responseFormatter = require('./middleware/responseFormatter');

const app = express();

// Middleware
app.use(express.json());
app.use(responseFormatter);

// API Info
app.get('/', (req, res) => {
  res.success({
    name: 'REST API Template',
    version: '1.0.0',
    endpoints: {
      v1: '/api/v1',
    },
  });
});

// API Routes (versioned)
app.use('/api/v1', apiV1Routes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
