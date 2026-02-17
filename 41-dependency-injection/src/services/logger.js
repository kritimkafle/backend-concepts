// Logger service
class Logger {
  constructor(prefix = 'APP') {
    this.prefix = prefix;
  }

  log(message) {
    console.log(`[${this.prefix}] ${new Date().toISOString()} - ${message}`);
  }

  error(message) {
    console.error(`[${this.prefix}] ${new Date().toISOString()} - ERROR: ${message}`);
  }
}

module.exports = Logger;
