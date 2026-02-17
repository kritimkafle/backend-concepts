# 25 - WebSockets with Socket.io

## 🎯 What This Template Does

This template demonstrates real-time bidirectional communication using Socket.io with Express.js for live updates, chat applications, and real-time notifications.

## 📚 When To Use It

- Chat applications
- Live notifications
- Real-time dashboards
- Collaborative editing
- Gaming applications
- Live streaming updates

## 🔧 How It Works Internally

1. **WebSocket Connection**: Persistent connection between client and server
2. **Events**: Emit and listen for custom events
3. **Rooms**: Group connections for targeted broadcasting
4. **Namespaces**: Separate concerns with different endpoints

## 📦 Installation Steps

```bash
cd 25-websockets-socketio
npm install
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |

## 📝 Key Concepts

### Server Setup
```javascript
const io = require('socket.io')(server, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('message', (data) => {
    io.emit('message', data);
  });
});
```

### Client Connection
```javascript
const socket = io('http://localhost:3000');
socket.emit('message', { text: 'Hello!' });
socket.on('message', (data) => console.log(data));
```

## 🎓 Difficulty Level

**Advanced** - Essential for real-time applications.
