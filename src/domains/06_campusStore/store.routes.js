const express = require('express');
const router = express.Router();
const { getAllProducts, createProduct } = require('./store.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllProducts)
  .post(protect, createProduct);

module.exports = router;