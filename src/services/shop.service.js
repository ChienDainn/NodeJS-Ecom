'use strict';

const shopModel = require('../models/shop.model');

class ShopService {
  static formatShop(shop) {
    return {
      id: shop.id,
      name: shop.name,
      email: shop.email,
      status: shop.status,
      verify: shop.verify,
      roles: shop.roles,
    };
  }

  static async getShopById(shopId) {
    const shop = await shopModel.findShopById(shopId);

    if (!shop) {
      const error = new Error('Shop not found');
      error.statusCode = 404;
      throw error;
    }

    return shop;
  }
}

module.exports = ShopService;
