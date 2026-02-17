/**
 * API v1 Routes Index
 * Aggregates all v1 routes
 */

const express = require('express');
const router = express.Router();

const postRoutes = require('./posts');
const commentRoutes = require('./comments');

// API Information
router.get('/', (req, res) => {
  res.success({
    version: 'v1',
    resources: [
      {
        name: 'Posts',
        endpoints: [
          { method: 'GET', path: '/posts', description: 'List all posts' },
          { method: 'GET', path: '/posts/:id', description: 'Get a post' },
          { method: 'POST', path: '/posts', description: 'Create a post' },
          { method: 'PUT', path: '/posts/:id', description: 'Update a post' },
          { method: 'PATCH', path: '/posts/:id', description: 'Partial update' },
          { method: 'DELETE', path: '/posts/:id', description: 'Delete a post' },
        ],
      },
      {
        name: 'Comments',
        endpoints: [
          { method: 'GET', path: '/posts/:postId/comments', description: 'List post comments' },
          { method: 'POST', path: '/posts/:postId/comments', description: 'Add comment' },
        ],
      },
    ],
  });
});

// Mount routes
router.use('/posts', postRoutes);

module.exports = router;
