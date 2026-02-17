require('dotenv').config();
const app = require('./app');
require('./queues/processors'); // Start job processors

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Bull Queue API running on http://localhost:${PORT}`);
});
