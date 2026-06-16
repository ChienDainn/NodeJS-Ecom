'use strict';

const AccessService = require('../services/access.service');

class AccessController {
  async signUp(req, res) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
      const shop = await AccessService.signUp({ name, email, password });

      return res.status(201).json({
        message: 'Sign up successfully',
        metadata: { shop },
      });
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || 'Internal Server Error',
      });
    }
  }
}

module.exports = new AccessController();
