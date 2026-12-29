const express = require('express');
const router = express.Router();
const { requestGatePass, getMyGatePasses } = require('./gatePass.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .post(protect, requestGatePass)
  .get(protect, getMyGatePasses);

module.exports = router;