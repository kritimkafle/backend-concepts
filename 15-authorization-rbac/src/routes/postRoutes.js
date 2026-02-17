const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authenticate');
const { 
  requirePermission, 
  requireMinRole,
  requireOwnershipOrRole 
} = require('../middleware/authorize');
const { PERMISSIONS, ROLES } = require('../config/rbac');

// Mock posts store
let posts = [
  { id: '1', title: 'First Post', content: 'Hello World', authorId: '2', published: true },
  { id: '2', title: 'Draft Post', content: 'Work in progress', authorId: '2', published: false },
];

/**
 * GET /api/posts
 * Anyone can read published posts
 */
router.get('/', authenticate, requirePermission(PERMISSIONS.POSTS_READ), (req, res) => {
  const visiblePosts = posts.filter(p => 
    p.published || p.authorId === req.user.id || req.user.role === 'admin'
  );
  
  res.json({
    success: true,
    data: visiblePosts,
  });
});

/**
 * POST /api/posts
 * Only users with posts:create permission
 */
router.post('/', authenticate, requirePermission(PERMISSIONS.POSTS_CREATE), (req, res) => {
  const { title, content } = req.body;
  
  const newPost = {
    id: Date.now().toString(),
    title,
    content,
    authorId: req.user.id,
    published: false,
    createdAt: new Date().toISOString(),
  };
  
  posts.push(newPost);
  
  res.status(201).json({
    success: true,
    message: 'Post created',
    data: newPost,
  });
});

/**
 * PUT /api/posts/:id
 * Authors can update own posts, editors/admins can update any
 */
router.put('/:id', authenticate, (req, res, next) => {
  const post = posts.find(p => p.id === req.params.id);
  
  if (!post) {
    return res.status(404).json({
      success: false,
      error: 'Post not found',
    });
  }
  
  // Attach resource for ownership check
  req.resource = post;
  next();
}, requireOwnershipOrRole('authorId', ROLES.ADMIN, ROLES.EDITOR), (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  
  posts[index] = {
    ...posts[index],
    ...req.body,
    id: posts[index].id,
    authorId: posts[index].authorId,
  };
  
  res.json({
    success: true,
    data: posts[index],
  });
});

/**
 * POST /api/posts/:id/publish
 * Only editors and above can publish
 */
router.post('/:id/publish', authenticate, requirePermission(PERMISSIONS.POSTS_PUBLISH), (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'Post not found',
    });
  }
  
  posts[index].published = true;
  
  res.json({
    success: true,
    message: 'Post published',
    data: posts[index],
  });
});

/**
 * DELETE /api/posts/:id
 * Only admins can delete
 */
router.delete('/:id', authenticate, requirePermission(PERMISSIONS.POSTS_DELETE), (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'Post not found',
    });
  }
  
  posts.splice(index, 1);
  
  res.json({
    success: true,
    message: 'Post deleted',
  });
});

module.exports = router;
