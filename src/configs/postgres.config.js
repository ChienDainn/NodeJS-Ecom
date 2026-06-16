const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.PG_HOST || '127.0.0.1',
  port: parseInt(process.env.PG_PORT || '5432', 10),
  database: process.env.PG_DATABASE || 'ecommerce',
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || '',
  max: parseInt(process.env.PG_POOL_MAX || '10', 10),
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  console.error('PostgreSQL pool error:', err.message);
});

async function connectPool() {
  const client = await pool.connect();

  try {
    await client.query('SELECT NOW()');
    console.log('PostgreSQL pool connected');
  } catch (error) {
    console.error('PostgreSQL pool connection error:', error.message);
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  pool,
  connectPool,
};
