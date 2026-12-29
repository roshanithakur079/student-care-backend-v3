const express = require('express');
const router = express.Router();
const { getMyCodeReviews, submitCodeForReview } = require('./codeReviewer.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyCodeReviews)
  .post(protect, submitCodeForReview);

module.exports = router;