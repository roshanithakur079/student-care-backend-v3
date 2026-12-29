const express = require('express');
const router = express.Router();
const { getAllNegotiations, startNegotiation } = require('./autoNegotiator.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllNegotiations)
  .post(protect, startNegotiation);

module.exports = router;