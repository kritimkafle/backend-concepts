const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

/**
 * GET /api/posts
 * List published posts
 */
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, category, authorId, search } = req.query;
    
    const where = {
      published: true,
    };
    
    if (category) {
      where.categories = {
        some: { slug: category },
      };
    }
    
    if (authorId) {
      where.authorId = parseInt(authorId);
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        skip,
        take: parseInt(limit),
        include: {
          author: {
            select: { id: true, name: true },
          },
          categories: {
            select: { id: true, name: true, slug: true },
          },
          _count: {
            select: { comments: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.post.count({ where }),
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
 * Get post with comments
 */
router.get('/:id', async (req, res, next) => {
  try {
    // Increment views and get post
    const post = await prisma.post.update({
      where: { id: parseInt(req.params.id) },
      data: { views: { increment: 1 } },
      include: {
        author: {
          select: { id: true, name: true },
        },
        categories: true,
        comments: {
          include: {
            author: {
              select: { id: true, name: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
    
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
    const { title, content, authorId, categoryIds, published } = req.body;
    
    const post = await prisma.post.create({
      data: {
        title,
        content,
        published: published || false,
        author: { connect: { id: authorId } },
        categories: categoryIds ? {
          connect: categoryIds.map(id => ({ id })),
        } : undefined,
      },
      include: {
        author: { select: { id: true, name: true } },
        categories: true,
      },
    });
    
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
    const { title, content, published, categoryIds } = req.body;
    
    const post = await prisma.post.update({
      where: { id: parseInt(req.params.id) },
      data: {
        title,
        content,
        published,
        categories: categoryIds ? {
          set: categoryIds.map(id => ({ id })),
        } : undefined,
      },
      include: {
        author: { select: { id: true, name: true } },
        categories: true,
      },
    });
    
    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/posts/:id/comments
 * Add comment to post
 */
router.post('/:id/comments', async (req, res, next) => {
  try {
    const { content, authorId } = req.body;
    
    const comment = await prisma.comment.create({
      data: {
        content,
        post: { connect: { id: parseInt(req.params.id) } },
        author: { connect: { id: authorId } },
      },
      include: {
        author: { select: { id: true, name: true } },
      },
    });
    
    res.status(201).json({
      success: true,
      data: comment,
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
    await prisma.post.delete({
      where: { id: parseInt(req.params.id) },
    });
    
    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
