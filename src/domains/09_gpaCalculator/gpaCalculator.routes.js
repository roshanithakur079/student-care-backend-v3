const express = require('express');
const router = express.Router();
const { calculateGpa, getMyGpaRecords } = require('./gpaCalculator.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyGpaRecords)
  .post(protect, calculateGpa);

module.exports = router;