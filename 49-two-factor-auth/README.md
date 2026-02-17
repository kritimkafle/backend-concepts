# 49 - Two-Factor Authentication (2FA)

## 🎯 What This Template Does

This template demonstrates Two-Factor Authentication (2FA) using TOTP (Time-based One-Time Password) with apps like Google Authenticator or Authy.

## 📚 When To Use It

- Enhanced account security
- Sensitive operations protection
- Compliance requirements
- Admin accounts
- Financial applications

## 📦 Installation Steps

```bash
cd 49-two-factor-auth
npm install
npm run dev
```

## 📝 Key Concepts

### TOTP Generation
```javascript
const speakeasy = require('speakeasy');

// Generate secret
const secret = speakeasy.generateSecret({
  name: 'MyApp (user@email.com)',
});

// Verify token
const verified = speakeasy.totp.verify({
  secret: secret.base32,
  encoding: 'base32',
  token: '123456',
  window: 1,
});
```

### QR Code for App Setup
```javascript
const qrcode = require('qrcode');
const qrCodeUrl = await qrcode.toDataURL(secret.otpauth_url);
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /2fa/setup | Generate 2FA secret |
| POST | /2fa/verify-setup | Verify and enable 2FA |
| POST | /2fa/verify | Verify 2FA token |
| POST | /2fa/disable | Disable 2FA |

## 🎓 Difficulty Level

**Intermediate** - Important security feature.
