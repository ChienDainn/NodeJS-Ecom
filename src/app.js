const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const { swaggerUi, swaggerSpec } = require('./configs/swagger.config');

const app = express();

// middlewares
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

const routes = require('./routes');

// swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// routes
app.use('/', routes);
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

module.exports = app;
