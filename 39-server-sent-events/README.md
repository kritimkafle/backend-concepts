# 39 - Server-Sent Events (SSE)

## 🎯 What This Template Does

This template demonstrates Server-Sent Events for real-time one-way communication from server to client - ideal for live updates, notifications, and feeds.

## 📚 When To Use It

- Live notifications
- Real-time dashboards
- Stock price updates
- Progress indicators
- Activity feeds

## 📦 Installation Steps

```bash
cd 39-server-sent-events
npm install
npm run dev
```

## 📝 Key Concepts

### SSE Endpoint
```javascript
app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  // Send event
  res.write(`data: ${JSON.stringify({ message: 'Hello' })}\n\n`);
});
```

### Client-Side
```javascript
const eventSource = new EventSource('/events');

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log(data);
};
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /events | SSE stream endpoint |
| GET | /events/notifications | Notification stream |
| POST | /broadcast | Send message to all clients |

## 🎓 Difficulty Level

**Intermediate** - Simpler than WebSockets.
