# 18 - Email Service (Nodemailer)

## 🎯 What This Template Does

This template demonstrates email sending with Nodemailer in Express.js, including HTML templates, attachments, and queue integration for reliable delivery.

## 📚 When To Use It

- User registration confirmation emails
- Password reset functionality
- Order notifications
- Newsletter sending
- Contact form submissions

## 🔧 How It Works Internally

1. **SMTP Configuration**: Connect to email provider
2. **Template Engine**: Render HTML email templates
3. **Transporter**: Send emails via SMTP
4. **Queue (Optional)**: Background email processing

### Email Flow:
```
Trigger → Build Email → Render Template → Send via SMTP → Handle Result
```

## 📦 Installation Steps

```bash
cd 18-email-nodemailer
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `SMTP_HOST` | SMTP server host | Required |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_USER` | SMTP username | Required |
| `SMTP_PASS` | SMTP password | Required |
| `EMAIL_FROM` | Default sender address | Required |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/email/send` | Send single email |
| POST | `/api/email/welcome` | Send welcome email |
| POST | `/api/email/reset-password` | Send password reset |
| POST | `/api/email/verify` | Verify SMTP connection |

## 📝 Key Concepts

### Transporter Configuration
```javascript
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});
```

### Sending Email
```javascript
const sendEmail = async (to, subject, html) => {
  const info = await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  });
  return info;
};
```

## 🎓 Difficulty Level

**Advanced** - Essential for user communication.
