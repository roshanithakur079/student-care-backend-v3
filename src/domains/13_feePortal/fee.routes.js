const express = require('express');
const router = express.Router();
const { getMyFees, payFee } = require('./fee.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyFees);

router.route('/pay')
  .post(protect, payFee);

module.exports = router;