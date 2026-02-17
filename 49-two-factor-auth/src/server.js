require('dotenv').config();
const express = require('express');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');

const app = express();
app.use(express.json());

// In-memory user storage
const users = new Map([
  ['user1', {
    id: 'user1',
    email: 'user1@example.com',
    password: 'password123', // In production, hash this!
    twoFactorEnabled: false,
    twoFactorSecret: null,
    twoFactorTempSecret: null,
  }],
]);

// Get user helper
const getUser = (userId) => users.get(userId);

app.get('/', (req, res) => {
  res.json({
    message: 'Two-Factor Authentication (2FA) Demo',
    concept: 'TOTP (Time-based One-Time Password) with Google Authenticator',
    flow: [
      '1. POST /2fa/setup - Get QR code and secret',
      '2. Scan QR code with authenticator app',
      '3. POST /2fa/verify-setup - Verify token to enable 2FA',
      '4. POST /login - Login with password',
      '5. POST /2fa/verify - Verify 2FA token to complete login',
    ],
    endpoints: {
      'POST /2fa/setup': 'Generate 2FA secret and QR code',
      'POST /2fa/verify-setup': 'Verify and enable 2FA { token }',
      'POST /login': 'Login with { userId, password }',
      'POST /2fa/verify': 'Verify 2FA token { userId, token }',
      'POST /2fa/disable': 'Disable 2FA { userId, token }',
      'GET /user/:id': 'Get user 2FA status',
    },
    testUser: { userId: 'user1', password: 'password123' },
  });
});

// Get user status
app.get('/user/:id', (req, res) => {
  const user = getUser(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({
    id: user.id,
    email: user.email,
    twoFactorEnabled: user.twoFactorEnabled,
  });
});

// Setup 2FA - Generate secret and QR code
app.post('/2fa/setup', async (req, res) => {
  try {
    const { userId } = req.body;
    const user = getUser(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.twoFactorEnabled) {
      return res.status(400).json({ error: '2FA already enabled' });
    }

    // Generate secret
    const secret = speakeasy.generateSecret({
      name: `MyApp (${user.email})`,
      issuer: 'MyApp',
    });

    // Store temp secret until verified
    user.twoFactorTempSecret = secret.base32;

    // Generate QR code
    const qrCodeDataUrl = await qrcode.toDataURL(secret.otpauth_url);

    res.json({
      message: 'Scan this QR code with your authenticator app',
      qrCode: qrCodeDataUrl,
      secret: secret.base32, // Backup code for manual entry
      manualEntryKey: secret.base32,
      nextStep: 'POST /2fa/verify-setup with the token from your app',
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify setup and enable 2FA
app.post('/2fa/verify-setup', (req, res) => {
  const { userId, token } = req.body;
  const user = getUser(userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (!user.twoFactorTempSecret) {
    return res.status(400).json({ error: 'No 2FA setup in progress. Call /2fa/setup first.' });
  }

  // Verify token
  const verified = speakeasy.totp.verify({
    secret: user.twoFactorTempSecret,
    encoding: 'base32',
    token: token,
    window: 1, // Allow 1 step before/after for clock drift
  });

  if (!verified) {
    return res.status(400).json({ error: 'Invalid token. Please try again.' });
  }

  // Enable 2FA
  user.twoFactorSecret = user.twoFactorTempSecret;
  user.twoFactorTempSecret = null;
  user.twoFactorEnabled = true;

  res.json({
    message: '2FA enabled successfully!',
    twoFactorEnabled: true,
  });
});

// Login step 1 - password verification
app.post('/login', (req, res) => {
  const { userId, password } = req.body;
  const user = getUser(userId);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  if (user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  if (user.twoFactorEnabled) {
    return res.json({
      message: '2FA required',
      requiresTwoFactor: true,
      nextStep: 'POST /2fa/verify with your authenticator token',
    });
  }

  // No 2FA, login complete
  res.json({
    message: 'Login successful',
    user: { id: user.id, email: user.email },
    token: 'jwt-token-would-go-here',
  });
});

// Login step 2 - verify 2FA token
app.post('/2fa/verify', (req, res) => {
  const { userId, token } = req.body;
  const user = getUser(userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (!user.twoFactorEnabled) {
    return res.status(400).json({ error: '2FA not enabled for this user' });
  }

  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: 'base32',
    token: token,
    window: 1,
  });

  if (!verified) {
    return res.status(401).json({ error: 'Invalid 2FA token' });
  }

  res.json({
    message: 'Login successful with 2FA',
    user: { id: user.id, email: user.email },
    token: 'jwt-token-would-go-here',
  });
});

// Disable 2FA
app.post('/2fa/disable', (req, res) => {
  const { userId, token } = req.body;
  const user = getUser(userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (!user.twoFactorEnabled) {
    return res.status(400).json({ error: '2FA not enabled' });
  }

  // Verify current token to disable
  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: 'base32',
    token: token,
    window: 1,
  });

  if (!verified) {
    return res.status(401).json({ error: 'Invalid 2FA token' });
  }

  user.twoFactorEnabled = false;
  user.twoFactorSecret = null;

  res.json({
    message: '2FA disabled successfully',
    twoFactorEnabled: false,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
