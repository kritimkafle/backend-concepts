# 43 - Multi-tenancy

## 🎯 What This Template Does

This template demonstrates multi-tenant architecture patterns - serving multiple customers (tenants) from a single application instance with data isolation.

## 📚 When To Use It

- SaaS applications
- White-label products
- Enterprise applications
- Shared platform services

## 📦 Installation Steps

```bash
cd 43-multi-tenancy
npm install
npm run dev
```

## 📝 Key Concepts

### Tenant Identification
```javascript
// From subdomain: tenant1.app.com
const tenant = req.hostname.split('.')[0];

// From header
const tenant = req.headers['x-tenant-id'];

// From JWT claim
const tenant = req.user.tenantId;
```

### Data Isolation Strategies
```javascript
// 1. Shared DB, Tenant Column
SELECT * FROM users WHERE tenant_id = 'tenant1'

// 2. Separate Schema per Tenant
SELECT * FROM tenant1.users

// 3. Separate Database per Tenant
connection = databases['tenant1']
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /tenants | List tenants |
| POST | /tenants | Create tenant |
| GET | /products | Get tenant products |
| POST | /products | Create product for tenant |

## 🎓 Difficulty Level

**Advanced** - SaaS architecture pattern.
