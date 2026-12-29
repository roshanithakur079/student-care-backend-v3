const express = require('express');
const router = express.Router();
const { getMyWellnessSessions, bookWellnessSession } = require('./mentalWellness.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyWellnessSessions)
  .post(protect, bookWellnessSession);

module.exports = router;