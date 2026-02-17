const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.json({
    message: 'Socket.io WebSocket Demo',
    events: {
      'join-room': 'Join a chat room',
      'leave-room': 'Leave a chat room',
      'chat-message': 'Send a message',
      'typing': 'Indicate typing',
      'broadcast': 'Broadcast to all users',
    },
    testPage: '/chat.html',
  });
});

app.get('/chat.html', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Socket.io Chat</title>
  <script src="/socket.io/socket.io.js"></script>
  <style>
    body { font-family: sans-serif; max-width: 600px; margin: 50px auto; }
    #messages { height: 300px; border: 1px solid #ccc; overflow-y: auto; padding: 10px; }
    .message { margin: 5px 0; padding: 5px; background: #f0f0f0; border-radius: 5px; }
    input, button { padding: 10px; margin: 5px; }
  </style>
</head>
<body>
  <h1>Socket.io Chat Demo</h1>
  <div id="messages"></div>
  <input type="text" id="username" placeholder="Username" value="User${Math.floor(Math.random()*1000)}">
  <input type="text" id="message" placeholder="Message">
  <button onclick="sendMessage()">Send</button>
  <script>
    const socket = io();
    socket.on('chat-message', (data) => {
      document.getElementById('messages').innerHTML += 
        '<div class="message"><b>' + data.username + '</b>: ' + data.message + '</div>';
    });
    function sendMessage() {
      socket.emit('chat-message', {
        username: document.getElementById('username').value,
        message: document.getElementById('message').value
      });
      document.getElementById('message').value = '';
    }
  </script>
</body>
</html>
  `);
});

module.exports = app;
