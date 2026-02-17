const express = require('express');
const router = express.Router();
const emailService = require('../services/emailService');
const { verifyConnection } = require('../config/email');

/**
 * GET /api/email/verify
 * Verify SMTP connection
 */
router.get('/verify', async (req, res) => {
  try {
    const result = await verifyConnection();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/email/send
 * Send custom email
 */
router.post('/send', async (req, res) => {
  try {
    const { to, subject, html, text } = req.body;
    
    if (!to || !subject) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject',
      });
    }
    
    const result = await emailService.send({
      to,
      subject,
      html: html || `<p>${text || 'No content'}</p>`,
      text,
    });
    
    res.json({
      success: true,
      message: 'Email sent',
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/email/welcome
 * Send welcome email
 */
router.post('/welcome', async (req, res) => {
  try {
    const { to, name } = req.body;
    
    if (!to || !name) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, name',
      });
    }
    
    const result = await emailService.sendWelcome(to, { name });
    
    res.json({
      success: true,
      message: 'Welcome email sent',
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/email/reset-password
 * Send password reset email
 */
router.post('/reset-password', async (req, res) => {
  try {
    const { to, name, resetToken } = req.body;
    
    if (!to || !name || !resetToken) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, name, resetToken',
      });
    }
    
    const result = await emailService.sendPasswordReset(to, {
      name,
      resetUrl: `${process.env.APP_URL}/reset-password?token=${resetToken}`,
      ip: req.ip,
    });
    
    res.json({
      success: true,
      message: 'Password reset email sent',
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/email/verify-email
 * Send email verification
 */
router.post('/verify-email', async (req, res) => {
  try {
    const { to, name, verifyToken } = req.body;
    
    if (!to || !name || !verifyToken) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, name, verifyToken',
      });
    }
    
    const result = await emailService.sendVerification(to, {
      name,
      verifyUrl: `${process.env.APP_URL}/verify-email?token=${verifyToken}`,
    });
    
    res.json({
      success: true,
      message: 'Verification email sent',
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/email/order-confirmation
 * Send order confirmation
 */
router.post('/order-confirmation', async (req, res) => {
  try {
    const { to, name, orderId, total, items } = req.body;
    
    if (!to || !orderId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, orderId',
      });
    }
    
    const result = await emailService.sendOrderConfirmation(to, {
      name: name || 'Customer',
      orderId,
      orderDate: new Date().toLocaleDateString(),
      total: total || '$0.00',
      orderUrl: `${process.env.APP_URL}/orders/${orderId}`,
    });
    
    res.json({
      success: true,
      message: 'Order confirmation email sent',
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
