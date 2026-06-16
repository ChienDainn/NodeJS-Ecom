'use strict';

const ShopService = require('../services/shop.service');

class ShopController {
  async getShop(req, res) {
    try {
      const shop = await ShopService.getShopById(req.params.shopId);

      return res.status(200).json({
        message: 'Get shop successfully',
        metadata: {
          shop: ShopService.formatShop(shop),
        },
      });
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || 'Internal Server Error',
      });
    }
  }
}

module.exports = new ShopController();
