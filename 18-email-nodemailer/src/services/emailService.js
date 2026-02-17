/**
 * Email Service
 * 
 * Provides email sending functionality
 */

const { transporter } = require('../config/email');
const { compileTemplate } = require('../templates/emailTemplates');

const emailService = {
  /**
   * Send raw email
   */
  async send(options) {
    if (!transporter) {
      console.log('📧 Preview mode - Email would be sent:', options);
      return { preview: true, ...options };
    }
    
    const mailOptions = {
      from: options.from || process.env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
      attachments: options.attachments,
    };
    
    const info = await transporter.sendMail(mailOptions);
    
    // For Ethereal, get preview URL
    const previewUrl = info.messageId?.includes('ethereal') 
      ? require('nodemailer').getTestMessageUrl(info)
      : null;
    
    return {
      success: true,
      messageId: info.messageId,
      previewUrl,
    };
  },
  
  /**
   * Send templated email
   */
  async sendTemplate(templateName, to, data) {
    const { subject, html } = compileTemplate(templateName, data);
    
    return this.send({
      to,
      subject,
      html,
    });
  },
  
  /**
   * Send welcome email
   */
  async sendWelcome(to, data) {
    return this.sendTemplate('welcome', to, {
      ...data,
      dashboardUrl: `${process.env.APP_URL}/dashboard`,
    });
  },
  
  /**
   * Send password reset email
   */
  async sendPasswordReset(to, data) {
    return this.sendTemplate('passwordReset', to, {
      ...data,
      expiresIn: '1 hour',
      timestamp: new Date().toISOString(),
    });
  },
  
  /**
   * Send email verification
   */
  async sendVerification(to, data) {
    return this.sendTemplate('emailVerification', to, data);
  },
  
  /**
   * Send order confirmation
   */
  async sendOrderConfirmation(to, data) {
    return this.sendTemplate('orderConfirmation', to, data);
  },
  
  /**
   * Send notification email
   */
  async sendNotification(to, data) {
    return this.sendTemplate('notification', to, data);
  },
  
  /**
   * Send email with attachment
   */
  async sendWithAttachment(to, subject, html, attachments) {
    return this.send({
      to,
      subject,
      html,
      attachments: attachments.map(att => ({
        filename: att.filename,
        content: att.content,
        contentType: att.contentType,
      })),
    });
  },
  
  /**
   * Send bulk emails
   */
  async sendBulk(recipients, subject, html) {
    const results = [];
    
    for (const to of recipients) {
      try {
        const result = await this.send({ to, subject, html });
        results.push({ to, success: true, ...result });
      } catch (error) {
        results.push({ to, success: false, error: error.message });
      }
    }
    
    return results;
  },
};

module.exports = emailService;
