'use strict';

const jwt = require('jsonwebtoken');

const createTokenPair = async (payload, publicKey, privateKey) => {
  try {
    const accessToken = await jwt.sign(payload, publicKey, {
      expiresIn: '2 days',
    });

    const refreshToken = await jwt.sign(payload, privateKey, {
      expiresIn: '7 days',
    });

    jwt.verify(accessToken, publicKey, (err) => {
      if (err) console.log('error verify::', err.message);
    });

    return { accessToken, refreshToken };
  } catch (error) {
    return error;
  }
};

const verifyToken = async (token, keySecret) => {
  return jwt.verify(token, keySecret);
};

const decodeToken = (token) => {
  return jwt.decode(token);
};

module.exports = {
  createTokenPair,
  verifyToken,
  decodeToken,
};
