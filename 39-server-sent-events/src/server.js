require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

// Store connected clients
const clients = new Set();

// SSE helper
const sendSSE = (res, data, event = null) => {
  if (event) {
    res.write(`event: ${event}\n`);
  }
  res.write(`data: ${JSON.stringify(data)}\n\n`);
};

// Broadcast to all clients
const broadcast = (data, event = null) => {
  clients.forEach(client => {
    sendSSE(client, data, event);
  });
};

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>SSE Demo</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
        #events { background: #f5f5f5; padding: 20px; border-radius: 8px; max-height: 400px; overflow-y: auto; }
        .event { padding: 10px; margin: 5px 0; background: white; border-radius: 4px; border-left: 4px solid #007bff; }
        button { padding: 10px 20px; margin: 5px; cursor: pointer; }
        .connected { color: green; }
        .disconnected { color: red; }
      </style>
    </head>
    <body>
      <h1>Server-Sent Events Demo</h1>
      <p>Status: <span id="status" class="disconnected">Disconnected</span></p>
      <p>Connected Clients: <span id="clients">0</span></p>
      <button onclick="sendMessage()">Send Test Message</button>
      <button onclick="sendNotification()">Send Notification</button>
      <h3>Events:</h3>
      <div id="events"></div>
      
      <script>
        const eventsDiv = document.getElementById('events');
        const statusSpan = document.getElementById('status');
        const clientsSpan = document.getElementById('clients');
        
        const eventSource = new EventSource('/events');
        
        eventSource.onopen = () => {
          statusSpan.textContent = 'Connected';
          statusSpan.className = 'connected';
        };
        
        eventSource.onerror = () => {
          statusSpan.textContent = 'Disconnected';
          statusSpan.className = 'disconnected';
        };
        
        eventSource.onmessage = (e) => {
          const data = JSON.parse(e.data);
          addEvent('message', data);
        };
        
        eventSource.addEventListener('notification', (e) => {
          const data = JSON.parse(e.data);
          addEvent('notification', data);
        });
        
        eventSource.addEventListener('stats', (e) => {
          const data = JSON.parse(e.data);
          clientsSpan.textContent = data.clients;
        });
        
        function addEvent(type, data) {
          const div = document.createElement('div');
          div.className = 'event';
          div.innerHTML = '<strong>' + type + ':</strong> ' + JSON.stringify(data);
          eventsDiv.insertBefore(div, eventsDiv.firstChild);
        }
        
        async function sendMessage() {
          await fetch('/broadcast', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: 'Hello from client at ' + new Date().toLocaleTimeString() })
          });
        }
        
        async function sendNotification() {
          await fetch('/notify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Alert', message: 'New notification!' })
          });
        }
      </script>
    </body>
    </html>
  `);
});

// SSE endpoint
app.get('/events', (req, res) => {
  // SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');

  // Add client
  clients.add(res);
  console.log(`Client connected. Total: ${clients.size}`);

  // Send initial connection message
  sendSSE(res, { connected: true, timestamp: new Date().toISOString() });

  // Broadcast updated client count
  broadcast({ clients: clients.size }, 'stats');

  // Send periodic heartbeat
  const heartbeat = setInterval(() => {
    sendSSE(res, { type: 'heartbeat', time: new Date().toISOString() }, 'heartbeat');
  }, 30000);

  // Handle client disconnect
  req.on('close', () => {
    clients.delete(res);
    clearInterval(heartbeat);
    console.log(`Client disconnected. Total: ${clients.size}`);
    broadcast({ clients: clients.size }, 'stats');
  });
});

// Broadcast message to all clients
app.post('/broadcast', (req, res) => {
  const { message } = req.body;
  broadcast({ message, timestamp: new Date().toISOString() });
  res.json({ success: true, clientsNotified: clients.size });
});

// Send notification event
app.post('/notify', (req, res) => {
  const { title, message } = req.body;
  broadcast({ title, message, timestamp: new Date().toISOString() }, 'notification');
  res.json({ success: true, clientsNotified: clients.size });
});

// Get stats
app.get('/stats', (req, res) => {
  res.json({ connectedClients: clients.size });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
