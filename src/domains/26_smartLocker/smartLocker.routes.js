const express = require('express');
const router = express.Router();
const { getMyLockers, storeInLocker } = require('./smartLocker.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyLockers)
  .post(protect, storeInLocker);

module.exports = router;