/**
 * Express Server Setup - Entry Point
 * 
 * This is the main entry point for the Express server.
 * It initializes the app and starts listening for requests.
 */

const app = require('./app');

// Define port - use environment variable or default to 3000
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`
  🚀 Server is running!
  
  📍 Local:    http://localhost:${PORT}
  🌍 Network:  http://0.0.0.0:${PORT}
  
  📝 Environment: ${process.env.NODE_ENV || 'development'}
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err.message);
  // Close server & exit process
  process.exit(1);
});
