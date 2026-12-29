const express = require('express');
const router = express.Router();
const { getMyCarbonLogs, logCarbonActivity } = require('./carbonTracker.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyCarbonLogs)
  .post(protect, logCarbonActivity);

module.exports = router;