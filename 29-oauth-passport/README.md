# 29 - OAuth 2.0 with Passport.js

## 🎯 What This Template Does

This template demonstrates OAuth 2.0 social login integration using Passport.js with Google authentication.

## 📚 When To Use It

- Social login (Google, Facebook, GitHub)
- Single Sign-On (SSO)
- Third-party authentication
- Reducing friction in user registration

## 📦 Installation Steps

```bash
cd 29-oauth-passport
npm install
# Configure .env with your OAuth credentials
npm run dev
```

## 🔧 Environment Variables

```env
PORT=3000
SESSION_SECRET=your-session-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
CALLBACK_URL=http://localhost:3000/auth/google/callback
```

## 📝 Key Concepts

### Passport Strategy
```javascript
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
  },
  (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
  }
));
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /auth/google | Start Google OAuth |
| GET | /auth/google/callback | OAuth callback |
| GET | /profile | View authenticated user |
| GET | /logout | Logout user |

## 🎓 Difficulty Level

**Intermediate** - Essential for modern auth.
