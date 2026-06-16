'use strict';

const { pool } = require('../configs/postgres.config');

const DOCUMENT_NAME = 'Shop';
const TABLE_NAME = 'shops';

const SHOP_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

async function createShop({ name, email, password, status, verify, roles }) {
  const { rows } = await pool.query(
    `INSERT INTO shops (name, email, password, status, verify, roles)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      name.trim(),
      email.trim(),
      password,
      status || SHOP_STATUS.INACTIVE,
      verify ?? false,
      JSON.stringify(roles || []),
    ]
  );

  return rows[0];
}

async function findShopById(id) {
  const { rows } = await pool.query('SELECT * FROM shops WHERE id = $1', [id]);
  return rows[0];
}

async function findShopByEmail(email) {
  const { rows } = await pool.query('SELECT * FROM shops WHERE email = $1', [
    email.trim(),
  ]);
  return rows[0];
}

module.exports = {
  DOCUMENT_NAME,
  TABLE_NAME,
  SHOP_STATUS,
  createShop,
  findShopById,
  findShopByEmail,
};
