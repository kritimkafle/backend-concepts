const { Server } = require('socket.io');

let io;

const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  // Connection handling
  io.on('connection', (socket) => {
    console.log(`✅ User connected: ${socket.id}`);

    // Join a room
    socket.on('join-room', (roomId) => {
      socket.join(roomId);
      socket.to(roomId).emit('user-joined', { userId: socket.id, roomId });
      console.log(`User ${socket.id} joined room ${roomId}`);
    });

    // Leave a room
    socket.on('leave-room', (roomId) => {
      socket.leave(roomId);
      socket.to(roomId).emit('user-left', { userId: socket.id, roomId });
    });

    // Chat message
    socket.on('chat-message', (data) => {
      const { roomId, message, username } = data;
      const payload = {
        id: Date.now(),
        message,
        username,
        userId: socket.id,
        timestamp: new Date().toISOString(),
      };

      if (roomId) {
        io.to(roomId).emit('chat-message', payload);
      } else {
        io.emit('chat-message', payload);
      }
    });

    // Typing indicator
    socket.on('typing', (data) => {
      const { roomId, username } = data;
      socket.to(roomId).emit('user-typing', { username, userId: socket.id });
    });

    socket.on('stop-typing', (data) => {
      const { roomId } = data;
      socket.to(roomId).emit('user-stop-typing', { userId: socket.id });
    });

    // Broadcast to all except sender
    socket.on('broadcast', (data) => {
      socket.broadcast.emit('broadcast', data);
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.id}`);
      io.emit('user-disconnected', { userId: socket.id });
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};

module.exports = { initializeSocket, getIO };
