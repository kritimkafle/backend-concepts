/**
 * Email Configuration
 * 
 * Configure nodemailer transporter
 */

const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  // Check if using Ethereal (test SMTP)
  const isEthereal = process.env.SMTP_HOST?.includes('ethereal');
  
  const config = {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for others
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  };
  
  // For development without real SMTP
  if (!process.env.SMTP_HOST) {
    console.log('📧 No SMTP configured. Using preview mode.');
    return null;
  }
  
  return nodemailer.createTransport(config);
};

const transporter = createTransporter();

// Verify connection (optional)
const verifyConnection = async () => {
  if (!transporter) {
    return { success: false, error: 'No SMTP configured' };
  }
  
  try {
    await transporter.verify();
    return { success: true, message: 'SMTP connection verified' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

module.exports = { transporter, verifyConnection };
