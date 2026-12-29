const express = require('express');
const router = express.Router();
const { getMyCredentials, storeCredential } = require('./blockchainLocker.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyCredentials)
  .post(protect, storeCredential);

module.exports = router;