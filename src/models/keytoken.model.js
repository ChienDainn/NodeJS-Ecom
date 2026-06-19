'use strict';

const { pool } = require('../configs/postgres.config');

const TABLE_NAME = 'key_tokens';

async function createKeyToken({ userId, publicKey, privateKey, refreshToken }) {
  const refreshTokens = refreshToken ? [refreshToken] : [];

  const { rows } = await pool.query(
    `INSERT INTO key_tokens (user_id, public_key, private_key, refresh_tokens)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, publicKey, privateKey, JSON.stringify(refreshTokens)]
  );

  return rows[0];
}

async function findByUserId(userId) {
  const { rows } = await pool.query(
    'SELECT * FROM key_tokens WHERE user_id = $1 ORDER BY id DESC LIMIT 1',
    [userId]
  );

  return rows[0];
}

async function updateRefreshTokens(userId, refreshTokens) {
  const { rows } = await pool.query(
    `UPDATE key_tokens
     SET refresh_tokens = $1, updated_at = NOW()
     WHERE user_id = $2
     RETURNING *`,
    [JSON.stringify(refreshTokens), userId]
  );

  return rows[0];
}

module.exports = {
  TABLE_NAME,
  createKeyToken,
  findByUserId,
  updateRefreshTokens,
};
