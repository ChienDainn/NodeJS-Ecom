'use strict';

const shopModel = require('../models/shop.model');
const ShopService = require('./shop.service');

class AccessService {
  static async signUp({ name, email, password }) {
    const existingShop = await shopModel.findShopByEmail(email);

    if (existingShop) {
      const error = new Error('Email already exists');
      error.statusCode = 409;
      throw error;
    }

    const shop = await shopModel.createShop({ name, email, password });
    return ShopService.formatShop(shop);
  }
}

module.exports = AccessService;
