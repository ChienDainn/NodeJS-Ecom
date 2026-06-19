'use strict';

const express = require('express');
const accessController = require('../../controllers/access.controller');

const router = express.Router();

router.post('/signup', accessController.signUp.bind(accessController));
router.post('/login', accessController.login.bind(accessController));
router.post('/refresh-token', accessController.refreshToken.bind(accessController));

module.exports = router;
