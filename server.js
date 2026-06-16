require('./src/configs/env.config');
const app = require('./src/app');
const { connectPool, pool } = require('./src/configs/postgres.config');

const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectPool();

  app.listen(PORT, () => {
    console.log(`[${process.env.NODE_ENV}] Server running on port ${PORT}`);
  });
}

async function shutdown() {
  await pool.end();
  console.log('PostgreSQL pool closed');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
