const path = require('path');
const dotenv = require('dotenv');

const NODE_ENV = process.env.NODE_ENV || 'development';

// Load theo môi trường: .env.development | .env.staging | .env.production
dotenv.config({
  path: path.resolve(process.cwd(), `.env.${NODE_ENV}`),
});

// Override local (không commit) nếu có file .env
dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
  override: true,
});

module.exports = NODE_ENV;
