const express = require('express');
const router = express.Router();

// Mock data
let products = [
  { id: '1', name: 'Laptop', price: 999.99, category: 'Electronics', inStock: true },
  { id: '2', name: 'Headphones', price: 149.99, category: 'Electronics', inStock: true },
];

/**
 * @openapi
 * /api/products:
 *   get:
 *     summary: Get all products
 *     description: Retrieve product catalog with filtering options
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *         description: Minimum price filter
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *         description: Maximum price filter
 *       - in: query
 *         name: inStock
 *         schema:
 *           type: boolean
 *         description: Filter by availability
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 */
router.get('/', (req, res) => {
  let filtered = [...products];
  
  if (req.query.category) {
    filtered = filtered.filter(p => p.category === req.query.category);
  }
  if (req.query.minPrice) {
    filtered = filtered.filter(p => p.price >= parseFloat(req.query.minPrice));
  }
  if (req.query.maxPrice) {
    filtered = filtered.filter(p => p.price <= parseFloat(req.query.maxPrice));
  }
  if (req.query.inStock !== undefined) {
    filtered = filtered.filter(p => p.inStock === (req.query.inStock === 'true'));
  }
  
  res.json({ success: true, data: filtered });
});

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Product'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }
  
  res.json({ success: true, data: product });
});

/**
 * @openapi
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *       - apiKey: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *           example:
 *             name: New Product
 *             price: 49.99
 *             category: Electronics
 *             inStock: true
 *     responses:
 *       201:
 *         description: Product created
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
router.post('/', (req, res) => {
  const { name, price, category, inStock = true } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ success: false, error: 'Name and price required' });
  }
  
  const newProduct = {
    id: String(products.length + 1),
    name,
    price,
    category,
    inStock,
  };
  
  products.push(newProduct);
  
  res.status(201).json({ success: true, data: newProduct });
});

module.exports = router;
