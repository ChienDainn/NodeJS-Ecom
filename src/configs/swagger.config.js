const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const path = require('path');

const port = process.env.PORT || 3000;

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'E-commerce API',
      version: '1.0.0',
      description: 'E-commerce backend API documentation',
    },
    servers: [
      {
        url: `http://localhost:${port}`,
        description: 'Base server',
      },
      {
        url: `http://localhost:${port}/v1/api`,
        description: 'API v1',
      },
    ],
  },
  apis: [
    path.join(__dirname, '../docs/swagger/components.swagger.js'),
    path.join(__dirname, '../docs/swagger/shop.swagger.js'),
    path.join(__dirname, '../docs/swagger/access.swagger.js'),
    path.join(__dirname, '../docs/swagger/health.swagger.js'),
  ],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  swaggerSpec,
};
