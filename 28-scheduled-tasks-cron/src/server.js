require('dotenv').config();
const express = require('express');
const cron = require('node-cron');

const app = express();
app.use(express.json());

// Task execution log
const taskLog = [];

const logTask = (name, result) => {
  const entry = { name, result, executedAt: new Date().toISOString() };
  taskLog.unshift(entry);
  if (taskLog.length > 100) taskLog.pop();
  console.log(`✅ Task: ${name} - ${result}`);
};

// Schedule tasks
const tasks = [];

// Every minute - Health check
tasks.push(cron.schedule('* * * * *', () => {
  logTask('health-check', 'System healthy');
}, { scheduled: true, name: 'health-check' }));

// Every 5 minutes - Cache cleanup
tasks.push(cron.schedule('*/5 * * * *', () => {
  logTask('cache-cleanup', 'Expired cache entries removed');
}, { scheduled: true, name: 'cache-cleanup' }));

// Every hour - Stats collection
tasks.push(cron.schedule('0 * * * *', () => {
  logTask('collect-stats', 'Hourly statistics collected');
}, { scheduled: true, name: 'collect-stats' }));

// Daily at midnight - Database backup
tasks.push(cron.schedule('0 0 * * *', () => {
  logTask('daily-backup', 'Database backup completed');
}, { scheduled: true, name: 'daily-backup' }));

// Weekly on Sunday at 2 AM - Full maintenance
tasks.push(cron.schedule('0 2 * * 0', () => {
  logTask('weekly-maintenance', 'Weekly maintenance completed');
}, { scheduled: true, name: 'weekly-maintenance' }));

console.log('📅 Scheduled tasks initialized');

app.get('/', (req, res) => {
  res.json({
    message: 'Scheduled Tasks Demo',
    scheduledTasks: [
      { name: 'health-check', schedule: 'Every minute' },
      { name: 'cache-cleanup', schedule: 'Every 5 minutes' },
      { name: 'collect-stats', schedule: 'Every hour' },
      { name: 'daily-backup', schedule: 'Daily at midnight' },
      { name: 'weekly-maintenance', schedule: 'Weekly on Sunday 2 AM' },
    ],
    endpoints: {
      'GET /tasks/log': 'View execution log',
      'POST /tasks/run/:name': 'Run task manually',
    },
  });
});

app.get('/tasks/log', (req, res) => {
  res.json({ success: true, log: taskLog });
});

app.post('/tasks/run/:name', (req, res) => {
  const { name } = req.params;
  logTask(name, 'Manually triggered');
  res.json({ success: true, message: `Task ${name} executed` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
