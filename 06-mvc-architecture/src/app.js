const express = require('express');
const userRoutes = require('./routes/userRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'MVC Architecture Demo' });
});

app.use('/api/users', userRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
