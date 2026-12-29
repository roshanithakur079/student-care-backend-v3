const express = require('express');
const router = express.Router();
const { getPrefetchStats, triggerPrefetch } = require('./predictivePrefetch.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getPrefetchStats)
  .post(protect, triggerPrefetch);

module.exports = router;