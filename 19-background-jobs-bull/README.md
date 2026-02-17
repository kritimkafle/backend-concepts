# 19 - Background Jobs (Bull Queue)

## 🎯 What This Template Does

This template demonstrates background job processing with Bull queue and Redis in Express.js for handling time-consuming tasks asynchronously.

## 📚 When To Use It

- Email sending in background
- Image/video processing
- Data import/export operations
- Scheduled tasks (cron jobs)
- Any long-running operations

## 🔧 How It Works Internally

1. **Redis Backend**: Bull uses Redis for job storage
2. **Producers**: Add jobs to the queue
3. **Consumers**: Process jobs from the queue
4. **Events**: Track job lifecycle (completed, failed, etc.)

### Queue Flow:
```
Add Job → Redis Queue → Worker Process → Complete/Fail → Callback
```

## 📦 Installation Steps

```bash
cd 19-background-jobs-bull
npm install
# Start Redis
docker run -d -p 6379:6379 redis:alpine
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379` |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/jobs/email` | Queue email job |
| POST | `/api/jobs/process-image` | Queue image processing |
| GET | `/api/jobs/:id` | Get job status |
| GET | `/api/jobs/queue/stats` | Queue statistics |

## 📝 Key Concepts

### Queue Setup
```javascript
const Queue = require('bull');
const emailQueue = new Queue('email', process.env.REDIS_URL);

// Process jobs
emailQueue.process(async (job) => {
  await sendEmail(job.data);
  return { sent: true };
});
```

### Adding Jobs
```javascript
await emailQueue.add(
  { to: 'user@example.com', subject: 'Hello' },
  { delay: 5000, attempts: 3 }
);
```

## 🎓 Difficulty Level

**Advanced** - Essential for scalable applications.
