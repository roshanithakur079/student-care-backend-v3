const express = require('express');
const router = express.Router();
const { getAllMenus, createOrUpdateMenu } = require('./messMenu.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllMenus)
  .post(protect, createOrUpdateMenu);

module.exports = router;