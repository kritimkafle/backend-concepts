/**
 * Server Entry Point with Environment Validation
 */

// Validate environment before anything else
const { runValidation } = require('./config/validateEnv');
runValidation();

const app = require('./app');
const config = require('./config');

app.listen(config.server.port, () => {
  console.log(`
  🚀 Server is running!
  
  📍 Port: ${config.server.port}
  🌍 Environment: ${config.server.nodeEnv}
  📝 Log Level: ${config.logging.level}
  `);
});
