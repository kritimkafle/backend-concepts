# 09 - Password Hashing (bcrypt)

## 🎯 What This Template Does

This template demonstrates secure password hashing using bcrypt. It shows how to hash passwords for storage and verify them during authentication.

## 📚 When To Use It

- User registration (hashing passwords before storing)
- User authentication (verifying passwords)
- Any scenario requiring secure password storage

## 🔧 How It Works Internally

### Bcrypt Algorithm:
1. **Salt Generation**: Random data added to password before hashing
2. **Key Derivation**: Computationally expensive function (prevents brute force)
3. **Hash Storage**: Salt is embedded in the hash output
4. **Verification**: Compare plaintext password against stored hash

### Why bcrypt?
- **Adaptive**: Work factor can be increased as computers get faster
- **Salt Built-in**: Each hash includes its own salt
- **Time-tested**: Widely used and vetted by security community

## 📦 Installation Steps

```bash
cd 09-password-hashing-bcrypt
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `BCRYPT_ROUNDS` | Hash cost factor | `12` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register with hashed password |
| POST | `/api/auth/login` | Login (verify password) |
| POST | `/api/auth/change-password` | Change password |

## 📝 Key Concepts

### Hashing a Password
```javascript
const bcrypt = require('bcrypt');
const SALT_ROUNDS = 12;

const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};
```

### Verifying a Password
```javascript
const verifyPassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};
```

## ⚠️ Security Best Practices

1. **Never store plain text passwords**
2. **Use adequate salt rounds** (12+ recommended)
3. **Use constant-time comparison** (bcrypt.compare does this)
4. **Increase rounds over time** as hardware improves

## 🎓 Difficulty Level

**Intermediate** - Essential for any authentication system.
