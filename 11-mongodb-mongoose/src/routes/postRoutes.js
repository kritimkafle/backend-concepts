const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

/**
 * GET /api/posts
 * List posts with filters
 */
router.get('/', async (req, res, next) => {
  try {
    const { status, author, tag, search, page = 1, limit = 10 } = req.query;
    
    const query = {};
    
    if (status) query.status = status;
    if (author) query.author = author;
    if (tag) query.tags = tag;
    if (search) {
      query.$text = { $search: search };
    }
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const [posts, total] = await Promise.all([
      Post.find(query)
        .sort('-createdAt')
        .skip(skip)
        .limit(parseInt(limit)),
      Post.countDocuments(query),
    ]);
    
    res.json({
      success: true,
      count: posts.length,
      total,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/posts/:id
 * Get a single post
 */
router.get('/:id', async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } }, // Increment views
      { new: true }
    );
    
    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Post not found',
      });
    }
    
    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/posts
 * Create a post
 */
router.post('/', async (req, res, next) => {
  try {
    const post = await Post.create(req.body);
    
    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/posts/:id
 * Update a post
 */
router.put('/:id', async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Post not found',
      });
    }
    
    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/posts/:id/like
 * Like a post
 */
router.post('/:id/like', async (req, res, next) => {
  try {
    const { userId } = req.body;
    
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { likes: userId } }, // Add to set (no duplicates)
      { new: true }
    );
    
    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Post not found',
      });
    }
    
    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/posts/:id
 * Delete a post
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Post not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
