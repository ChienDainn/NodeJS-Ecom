'use strict';

const AccessService = require('../services/access.service');

class AccessController {
  sendResponse(res, result, successStatus) {
    if (result.status === 'error') {
      let statusCode = 400;

      if (result.code === 'xxxx') statusCode = 409;
      if (result.code === 'AUTH_001' || result.code === 'AUTH_003') {
        statusCode = 401;
      }

      return res.status(statusCode).json(result);
    }

    return res.status(successStatus).json(result);
  }

  async signUp(req, res) {
    const result = await AccessService.signUp(req.body);
    return this.sendResponse(res, result, 201);
  }

  async login(req, res) {
    const result = await AccessService.login(req.body);
    return this.sendResponse(res, result, 200);
  }

  async refreshToken(req, res) {
    const result = await AccessService.refreshToken(req.body);
    return this.sendResponse(res, result, 200);
  }
}

module.exports = new AccessController();
