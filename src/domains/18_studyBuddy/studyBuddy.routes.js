const express = require('express');
const router = express.Router();
const { findPeers, updateProfile } = require('./studyBuddy.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, findPeers)
  .post(protect, updateProfile);

module.exports = router;