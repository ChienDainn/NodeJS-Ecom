const { pool } = require('../configs/postgres.config');

async function poolConnect() {
  const client = await pool.connect();

  return {
    client,
    release: () => client.release(),
  };
}

module.exports = {
  pool,
  poolConnect,
};
