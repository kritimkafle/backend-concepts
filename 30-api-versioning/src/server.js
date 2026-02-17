require('dotenv').config();
const express = require('express');
const v1Routes = require('./routes/v1');
const v2Routes = require('./routes/v2');

const app = express();
app.use(express.json());

// Version routes - URL Path versioning
app.use('/api/v1', v1Routes);
app.use('/api/v2', v2Routes);

// Default route shows available versions
app.get('/', (req, res) => {
  res.json({
    message: 'API Versioning Demo',
    strategies: {
      urlPath: 'Most common - /api/v1/resource',
      header: 'API-Version: v1',
      queryParam: '/api/resource?version=1',
    },
    versions: {
      v1: {
        status: 'deprecated',
        sunset: '2025-01-01',
        endpoints: ['/api/v1/users', '/api/v1/products'],
      },
      v2: {
        status: 'current',
        endpoints: ['/api/v2/users', '/api/v2/products'],
        improvements: ['Pagination', 'Extended fields', 'HATEOAS links'],
      },
    },
  });
});

// Version info endpoint
app.get('/api/versions', (req, res) => {
  res.json({
    available: ['v1', 'v2'],
    current: 'v2',
    deprecated: ['v1'],
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
