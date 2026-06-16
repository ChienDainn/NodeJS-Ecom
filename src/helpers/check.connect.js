const { poolConnect } = require('./pool.connect');

async function checkConnect() {
  const { client, release } = await poolConnect();

  try {
    await client.query('SELECT 1');
    return 'connected';
  } catch {
    return 'disconnected';
  } finally {
    release();
  }
}

module.exports = checkConnect;
