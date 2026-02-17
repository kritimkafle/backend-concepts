# 23 - Authentication with Clerk

## 🎯 What This Template Does

This template demonstrates authentication integration with Clerk, a modern authentication platform providing user management, SSO, and multi-factor authentication out of the box.

## 📚 When To Use It

- Applications requiring quick auth setup
- Projects needing social login (Google, GitHub, etc.)
- Apps requiring multi-factor authentication
- When you want managed user profiles

## 🔧 How It Works Internally

1. **Clerk SDK**: Integrates with Express middleware
2. **JWT Verification**: Validates Clerk session tokens
3. **User Sync**: Access Clerk user data in routes
4. **Webhooks**: Handle user events (create, update, delete)

### Auth Flow:
```
Frontend Login → Clerk Session → Send Token → Verify in Express → Access Protected Routes
```

## 📦 Installation Steps

```bash
cd 23-auth-clerk
npm install
# Configure Clerk keys in .env
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `CLERK_PUBLISHABLE_KEY` | Clerk publishable key | Yes |
| `CLERK_SECRET_KEY` | Clerk secret key | Yes |
| `CLERK_WEBHOOK_SECRET` | Webhook signing secret | Optional |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/public` | Public endpoint |
| GET | `/api/protected` | Requires auth |
| GET | `/api/user` | Get current user |
| POST | `/api/webhooks/clerk` | Clerk webhooks |

## 📝 Key Concepts

### Clerk Middleware
```javascript
const { ClerkExpressRequireAuth } = require('@clerk/clerk-sdk-node');

app.get('/api/protected', 
  ClerkExpressRequireAuth(),
  (req, res) => {
    res.json({ userId: req.auth.userId });
  }
);
```

### Get User Data
```javascript
const { clerkClient } = require('@clerk/clerk-sdk-node');

const user = await clerkClient.users.getUser(userId);
```

## 🎓 Difficulty Level

**Advanced** - Modern authentication solution.
