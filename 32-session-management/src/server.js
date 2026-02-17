require('dotenv').config();
const express = require('express');
const session = require('express-session');

const app = express();
app.use(express.json());

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set true in production with HTTPS
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
  },
}));

// Initialize cart in session
const initCart = (req) => {
  if (!req.session.cart) {
    req.session.cart = [];
  }
};

// Sample products
const products = [
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Mouse', price: 29.99 },
  { id: 3, name: 'Keyboard', price: 79.99 },
];

app.get('/', (req, res) => {
  res.json({
    message: 'Session Management Demo',
    sessionId: req.sessionID,
    endpoints: {
      'POST /auth/login': 'Login with { username }',
      'GET /auth/logout': 'Logout',
      'GET /profile': 'View session profile',
      'GET /products': 'List products',
      'POST /cart/add': 'Add to cart { productId, quantity }',
      'GET /cart': 'View cart',
      'DELETE /cart/clear': 'Clear cart',
    },
  });
});

// Login - create session
app.post('/auth/login', (req, res) => {
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ error: 'Username required' });
  }

  req.session.user = {
    username,
    loginAt: new Date().toISOString(),
  };
  req.session.views = 0;

  res.json({
    success: true,
    message: `Welcome, ${username}!`,
    sessionId: req.sessionID,
  });
});

// Logout - destroy session
app.get('/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ error: 'Logout failed' });
    res.json({ success: true, message: 'Logged out' });
  });
});

// Profile - view session data
app.get('/profile', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Not logged in' });
  }

  req.session.views = (req.session.views || 0) + 1;

  res.json({
    user: req.session.user,
    views: req.session.views,
    sessionId: req.sessionID,
  });
});

// Products
app.get('/products', (req, res) => {
  res.json({ products });
});

// Add to cart
app.post('/cart/add', (req, res) => {
  initCart(req);

  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const existingItem = req.session.cart.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    req.session.cart.push({ productId, name: product.name, price: product.price, quantity });
  }

  res.json({
    success: true,
    message: `Added ${product.name} to cart`,
    cart: req.session.cart,
  });
});

// View cart
app.get('/cart', (req, res) => {
  initCart(req);

  const total = req.session.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.json({
    cart: req.session.cart,
    itemCount: req.session.cart.length,
    total: total.toFixed(2),
  });
});

// Clear cart
app.delete('/cart/clear', (req, res) => {
  req.session.cart = [];
  res.json({ success: true, message: 'Cart cleared' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
