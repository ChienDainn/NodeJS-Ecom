'use strict';

const express = require('express');
const accessController = require('../../controllers/access.controller');

const router = express.Router();

router.post('/signup', accessController.signUp.bind(accessController));

module.exports = router;
