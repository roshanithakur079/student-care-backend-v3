const express = require('express');
const router = express.Router();
const { getMyLaundryOrders, bookLaundrySlot } = require('./laundry.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyLaundryOrders)
  .post(protect, bookLaundrySlot);

module.exports = router;