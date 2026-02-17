/**
 * Posts Routes - RESTful Resource
 */

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Mock data store
let posts = [
  { id: '1', title: 'First Post', content: 'Hello World', author: 'John', createdAt: new Date().toISOString() },
  { id: '2', title: 'Second Post', content: 'REST APIs are great', author: 'Jane', createdAt: new Date().toISOString() },
];

let comments = [
  { id: '1', postId: '1', text: 'Great post!', author: 'Alice' },
  { id: '2', postId: '1', text: 'Thanks for sharing', author: 'Bob' },
];

/**
 * GET /api/v1/posts
 * List all posts with pagination
 */
router.get('/', (req, res) => {
  const { page = 1, limit = 10, sort = 'createdAt', order = 'desc' } = req.query;
  
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  // Sort posts
  const sortedPosts = [...posts].sort((a, b) => {
    if (order === 'asc') return a[sort] > b[sort] ? 1 : -1;
    return a[sort] < b[sort] ? 1 : -1;
  });
  
  const paginatedPosts = sortedPosts.slice(startIndex, endIndex);
  
  res.success(paginatedPosts, {
    pagination: {
      page: pageNum,
      limit: limitNum,
      total: posts.length,
      totalPages: Math.ceil(posts.length / limitNum),
      hasNext: endIndex < posts.length,
      hasPrev: pageNum > 1,
    },
    links: {
      self: `/api/v1/posts?page=${pageNum}&limit=${limitNum}`,
      first: `/api/v1/posts?page=1&limit=${limitNum}`,
      last: `/api/v1/posts?page=${Math.ceil(posts.length / limitNum)}&limit=${limitNum}`,
      ...(endIndex < posts.length && { next: `/api/v1/posts?page=${pageNum + 1}&limit=${limitNum}` }),
      ...(pageNum > 1 && { prev: `/api/v1/posts?page=${pageNum - 1}&limit=${limitNum}` }),
    },
  });
});

/**
 * GET /api/v1/posts/:id
 * Get a single post
 */
router.get('/:id', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  
  if (!post) {
    return res.error('Post not found', 404, 'RESOURCE_NOT_FOUND');
  }
  
  // Include links to related resources (HATEOAS)
  res.success({
    ...post,
    _links: {
      self: `/api/v1/posts/${post.id}`,
      comments: `/api/v1/posts/${post.id}/comments`,
      collection: '/api/v1/posts',
    },
  });
});

/**
 * POST /api/v1/posts
 * Create a new post
 */
router.post('/', (req, res) => {
  const { title, content, author } = req.body;
  
  if (!title || !content) {
    return res.error('Title and content are required', 400, 'VALIDATION_ERROR');
  }
  
  const newPost = {
    id: uuidv4(),
    title,
    content,
    author: author || 'Anonymous',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  posts.push(newPost);
  
  res.status(201).success(newPost, {
    _links: {
      self: `/api/v1/posts/${newPost.id}`,
    },
  });
});

/**
 * PUT /api/v1/posts/:id
 * Full update of a post
 */
router.put('/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  
  if (index === -1) {
    return res.error('Post not found', 404, 'RESOURCE_NOT_FOUND');
  }
  
  const { title, content, author } = req.body;
  
  if (!title || !content) {
    return res.error('Title and content are required', 400, 'VALIDATION_ERROR');
  }
  
  posts[index] = {
    ...posts[index],
    title,
    content,
    author: author || posts[index].author,
    updatedAt: new Date().toISOString(),
  };
  
  res.success(posts[index]);
});

/**
 * PATCH /api/v1/posts/:id
 * Partial update of a post
 */
router.patch('/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  
  if (index === -1) {
    return res.error('Post not found', 404, 'RESOURCE_NOT_FOUND');
  }
  
  posts[index] = {
    ...posts[index],
    ...req.body,
    id: posts[index].id, // Preserve ID
    updatedAt: new Date().toISOString(),
  };
  
  res.success(posts[index]);
});

/**
 * DELETE /api/v1/posts/:id
 * Delete a post
 */
router.delete('/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  
  if (index === -1) {
    return res.error('Post not found', 404, 'RESOURCE_NOT_FOUND');
  }
  
  posts.splice(index, 1);
  
  // 204 No Content is standard for successful DELETE
  res.status(204).send();
});

/**
 * GET /api/v1/posts/:postId/comments
 * Nested resource - Get comments for a post
 */
router.get('/:postId/comments', (req, res) => {
  const post = posts.find(p => p.id === req.params.postId);
  
  if (!post) {
    return res.error('Post not found', 404, 'RESOURCE_NOT_FOUND');
  }
  
  const postComments = comments.filter(c => c.postId === req.params.postId);
  
  res.success(postComments, {
    _links: {
      post: `/api/v1/posts/${req.params.postId}`,
    },
  });
});

/**
 * POST /api/v1/posts/:postId/comments
 * Add a comment to a post
 */
router.post('/:postId/comments', (req, res) => {
  const post = posts.find(p => p.id === req.params.postId);
  
  if (!post) {
    return res.error('Post not found', 404, 'RESOURCE_NOT_FOUND');
  }
  
  const { text, author } = req.body;
  
  if (!text) {
    return res.error('Comment text is required', 400, 'VALIDATION_ERROR');
  }
  
  const newComment = {
    id: uuidv4(),
    postId: req.params.postId,
    text,
    author: author || 'Anonymous',
    createdAt: new Date().toISOString(),
  };
  
  comments.push(newComment);
  
  res.status(201).success(newComment);
});

module.exports = router;
