require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

// In-memory tenant data store
const tenants = new Map([
  ['tenant1', { id: 'tenant1', name: 'Acme Corp', plan: 'premium' }],
  ['tenant2', { id: 'tenant2', name: 'Beta Inc', plan: 'basic' }],
]);

// In-memory data with tenant isolation
const data = {
  products: [
    { id: 1, tenantId: 'tenant1', name: 'Product A', price: 99.99 },
    { id: 2, tenantId: 'tenant1', name: 'Product B', price: 149.99 },
    { id: 3, tenantId: 'tenant2', name: 'Product X', price: 79.99 },
  ],
  users: [
    { id: 1, tenantId: 'tenant1', name: 'John', role: 'admin' },
    { id: 2, tenantId: 'tenant1', name: 'Jane', role: 'user' },
    { id: 3, tenantId: 'tenant2', name: 'Bob', role: 'admin' },
  ],
};

let nextProductId = 4;
let nextUserId = 4;

// Tenant identification middleware
const identifyTenant = (req, res, next) => {
  // Strategy 1: Header-based (most common for APIs)
  let tenantId = req.headers['x-tenant-id'];

  // Strategy 2: Subdomain-based (for web apps)
  if (!tenantId) {
    const host = req.hostname;
    if (host.includes('.')) {
      tenantId = host.split('.')[0];
    }
  }

  // Strategy 3: URL path-based
  if (!tenantId && req.path.startsWith('/t/')) {
    tenantId = req.path.split('/')[2];
  }

  if (!tenantId) {
    return res.status(400).json({
      error: 'Tenant not identified',
      hint: 'Provide X-Tenant-Id header',
    });
  }

  const tenant = tenants.get(tenantId);
  if (!tenant) {
    return res.status(404).json({ error: 'Tenant not found' });
  }

  req.tenant = tenant;
  req.tenantId = tenantId;
  next();
};

// Tenant-scoped query helper
const getTenantData = (collection, tenantId) => {
  return data[collection].filter(item => item.tenantId === tenantId);
};

app.get('/', (req, res) => {
  res.json({
    message: 'Multi-tenancy Demo',
    strategies: {
      header: 'X-Tenant-Id: tenant1',
      subdomain: 'tenant1.localhost:3000',
      path: '/t/tenant1/products',
    },
    tenants: Array.from(tenants.values()),
    endpoints: {
      'GET /tenants': 'List all tenants (admin)',
      'POST /tenants': 'Create tenant',
      'GET /products': 'List tenant products (requires X-Tenant-Id)',
      'POST /products': 'Create product for tenant',
      'GET /users': 'List tenant users',
    },
  });
});

// Admin: List tenants
app.get('/tenants', (req, res) => {
  res.json({
    tenants: Array.from(tenants.values()),
  });
});

// Admin: Create tenant
app.post('/tenants', (req, res) => {
  const { id, name, plan = 'basic' } = req.body;

  if (!id || !name) {
    return res.status(400).json({ error: 'id and name required' });
  }

  if (tenants.has(id)) {
    return res.status(409).json({ error: 'Tenant already exists' });
  }

  const tenant = { id, name, plan, createdAt: new Date().toISOString() };
  tenants.set(id, tenant);

  res.status(201).json({ tenant });
});

// Tenant-scoped: List products
app.get('/products', identifyTenant, (req, res) => {
  const products = getTenantData('products', req.tenantId);
  res.json({
    tenant: req.tenant.name,
    products,
    count: products.length,
  });
});

// Tenant-scoped: Create product
app.post('/products', identifyTenant, (req, res) => {
  const { name, price } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'name required' });
  }

  const product = {
    id: nextProductId++,
    tenantId: req.tenantId,
    name,
    price: price || 0,
    createdAt: new Date().toISOString(),
  };

  data.products.push(product);

  res.status(201).json({ product });
});

// Tenant-scoped: List users
app.get('/users', identifyTenant, (req, res) => {
  const users = getTenantData('users', req.tenantId);
  res.json({
    tenant: req.tenant.name,
    users,
    count: users.length,
  });
});

// Tenant-scoped: Create user
app.post('/users', identifyTenant, (req, res) => {
  const { name, role = 'user' } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'name required' });
  }

  const user = {
    id: nextUserId++,
    tenantId: req.tenantId,
    name,
    role,
    createdAt: new Date().toISOString(),
  };

  data.users.push(user);

  res.status(201).json({ user });
});

// Path-based tenant routing
app.get('/t/:tenantId/products', (req, res) => {
  const { tenantId } = req.params;
  const tenant = tenants.get(tenantId);

  if (!tenant) {
    return res.status(404).json({ error: 'Tenant not found' });
  }

  const products = getTenantData('products', tenantId);
  res.json({ tenant: tenant.name, products });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
