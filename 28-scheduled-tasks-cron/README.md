# 28 - Scheduled Tasks (node-cron)

## 🎯 What This Template Does

This template demonstrates scheduled task execution using node-cron for running periodic jobs like cleanup, reports, and maintenance tasks.

## 📚 When To Use It

- Daily report generation
- Database cleanup tasks
- Cache invalidation
- Sending scheduled emails
- System health checks

## 📦 Installation Steps

```bash
cd 28-scheduled-tasks-cron
npm install
npm run dev
```

## 📝 Key Concepts

### Cron Expression
```javascript
const cron = require('node-cron');

// Run every minute
cron.schedule('* * * * *', () => {
  console.log('Running every minute');
});

// Run daily at midnight
cron.schedule('0 0 * * *', () => {
  console.log('Daily cleanup');
});
```

### Cron Syntax
```
┌──────────── minute (0-59)
│ ┌────────── hour (0-23)
│ │ ┌──────── day of month (1-31)
│ │ │ ┌────── month (1-12)
│ │ │ │ ┌──── day of week (0-7)
* * * * *
```

## 🎓 Difficulty Level

**Intermediate** - Common for automation.
