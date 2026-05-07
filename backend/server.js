require('dotenv').config({ path: 'backend/.env' });
const app = require('./app');
const connectDB = require('./config/db');
const { seedContent } = require('./services/seedService');

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB();
  await seedContent();
  app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
  });
}

start().catch(error => {
  console.error('Server failed to start:', error.message);
  if (error.message.includes('ECONNREFUSED') || error.message.includes('Server selection timed out')) {
    console.error('MongoDB is not reachable. Start MongoDB or update MONGODB_URI in backend/.env.');
  }
  process.exit(1);
});
