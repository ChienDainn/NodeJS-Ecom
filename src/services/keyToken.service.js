'use strict';

const keytokenModel = require('../models/keytoken.model');

class KeyTokenService {
  static createKeyToken = async ({ userId, publicKey, privateKey }) => {
    try {
      const publicKeyString = publicKey.toString();
      const privateKeyString = privateKey.toString();

      const keyToken = await keytokenModel.createKeyToken({
        userId,
        publicKey: publicKeyString,
        privateKey: privateKeyString,
      });

      return keyToken ? publicKeyString : null;
    } catch (error) {
      return error;
    }
  };

  static findByUserId = async (userId) => {
    return keytokenModel.findByUserId(userId);
  };

  static updateRefreshTokens = async (userId, refreshTokens) => {
    return keytokenModel.updateRefreshTokens(userId, refreshTokens);
  };
}

module.exports = KeyTokenService;
