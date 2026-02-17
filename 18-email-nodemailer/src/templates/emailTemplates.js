/**
 * Email Templates
 * 
 * HTML email templates using Handlebars
 */

const Handlebars = require('handlebars');

// ===========================================
// BASE TEMPLATE
// ===========================================

const baseTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{subject}}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
    .button { display: inline-block; background: #667eea; color: white !important; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
    .footer { text-align: center; color: #888; font-size: 12px; margin-top: 20px; }
    h1 { margin: 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>{{appName}}</h1>
    </div>
    <div class="content">
      {{{body}}}
    </div>
    <div class="footer">
      <p>&copy; {{year}} {{appName}}. All rights reserved.</p>
      <p>{{footerText}}</p>
    </div>
  </div>
</body>
</html>
`;

// ===========================================
// EMAIL TEMPLATES
// ===========================================

const templates = {
  welcome: {
    subject: 'Welcome to {{appName}}!',
    body: `
      <h2>Welcome, {{name}}! 👋</h2>
      <p>We're thrilled to have you on board. Your account has been successfully created.</p>
      <p>Here's what you can do next:</p>
      <ul>
        <li>Complete your profile</li>
        <li>Explore our features</li>
        <li>Connect with other users</li>
      </ul>
      <p style="text-align: center;">
        <a href="{{dashboardUrl}}" class="button">Go to Dashboard</a>
      </p>
      <p>If you have any questions, feel free to reply to this email.</p>
      <p>Best regards,<br>The {{appName}} Team</p>
    `,
  },
  
  passwordReset: {
    subject: 'Reset Your Password - {{appName}}',
    body: `
      <h2>Password Reset Request 🔐</h2>
      <p>Hi {{name}},</p>
      <p>We received a request to reset your password. Click the button below to create a new password:</p>
      <p style="text-align: center;">
        <a href="{{resetUrl}}" class="button">Reset Password</a>
      </p>
      <p>This link will expire in {{expiresIn}}.</p>
      <p>If you didn't request this, you can safely ignore this email. Your password won't change.</p>
      <p>For security, this request was received from:</p>
      <ul>
        <li>IP: {{ip}}</li>
        <li>Time: {{timestamp}}</li>
      </ul>
      <p>Best regards,<br>The {{appName}} Security Team</p>
    `,
  },
  
  emailVerification: {
    subject: 'Verify Your Email - {{appName}}',
    body: `
      <h2>Verify Your Email Address ✉️</h2>
      <p>Hi {{name}},</p>
      <p>Please verify your email address by clicking the button below:</p>
      <p style="text-align: center;">
        <a href="{{verifyUrl}}" class="button">Verify Email</a>
      </p>
      <p>Or copy and paste this link: <br><code>{{verifyUrl}}</code></p>
      <p>This link will expire in 24 hours.</p>
      <p>Best regards,<br>The {{appName}} Team</p>
    `,
  },
  
  orderConfirmation: {
    subject: 'Order Confirmed #{{orderId}} - {{appName}}',
    body: `
      <h2>Order Confirmed! 🎉</h2>
      <p>Hi {{name}},</p>
      <p>Thank you for your order. Here are the details:</p>
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd;"><strong>Order ID</strong></td>
          <td style="padding: 10px; border: 1px solid #ddd;">{{orderId}}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd;"><strong>Date</strong></td>
          <td style="padding: 10px; border: 1px solid #ddd;">{{orderDate}}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd;"><strong>Total</strong></td>
          <td style="padding: 10px; border: 1px solid #ddd;">{{total}}</td>
        </tr>
      </table>
      <p style="text-align: center;">
        <a href="{{orderUrl}}" class="button">View Order</a>
      </p>
      <p>We'll send you another email when your order ships.</p>
      <p>Best regards,<br>The {{appName}} Team</p>
    `,
  },
  
  notification: {
    subject: '{{title}} - {{appName}}',
    body: `
      <h2>{{title}}</h2>
      <p>Hi {{name}},</p>
      <p>{{message}}</p>
      {{#if actionUrl}}
      <p style="text-align: center;">
        <a href="{{actionUrl}}" class="button">{{actionText}}</a>
      </p>
      {{/if}}
      <p>Best regards,<br>The {{appName}} Team</p>
    `,
  },
};

// ===========================================
// TEMPLATE COMPILER
// ===========================================

const compileTemplate = (templateName, data) => {
  const template = templates[templateName];
  
  if (!template) {
    throw new Error(`Template "${templateName}" not found`);
  }
  
  // Compile subject and body
  const subjectTemplate = Handlebars.compile(template.subject);
  const bodyTemplate = Handlebars.compile(template.body);
  const baseHtmlTemplate = Handlebars.compile(baseTemplate);
  
  // Default data
  const defaultData = {
    appName: 'Your App',
    year: new Date().getFullYear(),
    footerText: 'You received this email because you signed up for our service.',
    ...data,
  };
  
  const subject = subjectTemplate(defaultData);
  const body = bodyTemplate(defaultData);
  const html = baseHtmlTemplate({ ...defaultData, subject, body });
  
  return { subject, html };
};

module.exports = { templates, compileTemplate };
