'use strict';

const shopModel = require('../models/shop.model');
const KeyTokenService = require('./keyToken.service');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { createTokenPair, verifyToken, decodeToken } = require('../auth/authUtils');
const { getInfoData } = require('../utils');

const RoleShop = {
  SHOP: 'SHOP',
  WRITER: 'WRITER',
  EDITOR: 'EDITOR',
  ADMIN: 'ADMIN',
};

class AccessService {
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

  static async issueTokens({ userId, email }) {
    const keyStore = await KeyTokenService.findByUserId(userId);

    if (!keyStore) {
      return {
        code: 'AUTH_002',
        message: 'Key store not found',
        status: 'error',
      };
    }

    const payload = { userId, email };
    const tokens = await createTokenPair(
      payload,
      keyStore.public_key,
      keyStore.private_key
    );

    const refreshTokens = keyStore.refresh_tokens || [];
    refreshTokens.push(tokens.refreshToken);

    await KeyTokenService.updateRefreshTokens(userId, refreshTokens);

    return {
      status: 'success',
      metadata: { tokens },
    };
  }

  static async login(body = {}) {
    const { email, password } = body;

    try {
      if (!email || !password) {
        return {
          code: 'ERR_002',
          message: 'Missing required fields',
          status: 'error',
        };
      }

      const shop = await shopModel.findShopByEmail(email);

      if (!shop) {
        return {
          code: 'AUTH_001',
          message: 'Email or password is incorrect',
          status: 'error',
        };
      }

      const isMatch = await bcrypt.compare(password, shop.password);

      if (!isMatch) {
        return {
          code: 'AUTH_001',
          message: 'Email or password is incorrect',
          status: 'error',
        };
      }

      const tokenResult = await AccessService.issueTokens({
        userId: shop.id,
        email: shop.email,
      });

      if (tokenResult.status === 'error') {
        return tokenResult;
      }

      return {
        code: 200,
        message: 'Login successfully',
        status: 'success',
        metadata: {
          shop: AccessService.formatShop(shop),
          tokens: tokenResult.metadata.tokens,
        },
      };
    } catch (error) {
      return {
        code: 'xxx',
        message: error.message,
        status: 'error',
      };
    }
  }

  static async refreshToken(body = {}) {
    const { refreshToken } = body;

    try {
      if (!refreshToken) {
        return {
          code: 'ERR_002',
          message: 'Missing refresh token',
          status: 'error',
        };
      }

      const decoded = decodeToken(refreshToken);

      if (!decoded || !decoded.userId) {
        return {
          code: 'AUTH_003',
          message: 'Invalid refresh token',
          status: 'error',
        };
      }

      const keyStore = await KeyTokenService.findByUserId(decoded.userId);

      if (!keyStore) {
        return {
          code: 'AUTH_002',
          message: 'Key store not found',
          status: 'error',
        };
      }

      await verifyToken(refreshToken, keyStore.private_key);

      const refreshTokensUsed = keyStore.refresh_tokens || [];

      if (!refreshTokensUsed.includes(refreshToken)) {
        return {
          code: 'AUTH_003',
          message: 'Refresh token not found',
          status: 'error',
        };
      }

      const payload = { userId: decoded.userId, email: decoded.email };
      const tokens = await createTokenPair(
        payload,
        keyStore.public_key,
        keyStore.private_key
      );

      const newRefreshTokens = refreshTokensUsed.filter(
        (token) => token !== refreshToken
      );
      newRefreshTokens.push(tokens.refreshToken);

      await KeyTokenService.updateRefreshTokens(decoded.userId, newRefreshTokens);

      return {
        code: 200,
        message: 'Refresh token successfully',
        status: 'success',
        metadata: { tokens },
      };
    } catch (error) {
      return {
        code: 'AUTH_003',
        message: 'Invalid refresh token',
        status: 'error',
      };
    }
  }

  static async signUp(body = {}) {
    const { name, email, password } = body;

    try {
      if (!name || !email || !password) {
        return {
          code: 'ERR_002',
          message: 'Missing required fields',
          status: 'error',
        };
      }

      const holderShop = await shopModel.findShopByEmail(email);

      if (holderShop) {
        return {
          code: 'xxxx',
          message: 'Shop already registered!',
          status: 'error',
        };
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const newShop = await shopModel.createShop({
        name,
        email,
        password: passwordHash,
        roles: [RoleShop.SHOP],
      });

      if (newShop) {
        const privateKey = crypto.randomBytes(64).toString('hex');
        const publicKey = crypto.randomBytes(64).toString('hex');

        const publicKeyString = await KeyTokenService.createKeyToken({
          userId: newShop.id,
          publicKey,
          privateKey,
        });

        if (!publicKeyString) {
          return {
            code: 'xxxx',
            message: 'publicKeyString error',
            status: 'error',
          };
        }

        const tokens = await createTokenPair(
          { userId: newShop.id, email: newShop.email },
          publicKeyString,
          privateKey
        );

        await KeyTokenService.updateRefreshTokens(newShop.id, [
          tokens.refreshToken,
        ]);

        return {
          code: 201,
          message: 'Register successfully',
          status: 'success',
          metadata: {
            shop: getInfoData({
              fields: ['id', 'name', 'email'],
              object: newShop,
            }),
            tokens,
          },
        };
      }
    } catch (error) {
      return {
        code: 'xxx',
        message: error.message,
        status: 'error',
      };
    }
  }
}

module.exports = AccessService;
