const express = require('express');
const router = express.Router();
const { getAllScholarships, applyForScholarship } = require('./scholarshipHub.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllScholarships);

router.route('/apply')
  .post(protect, applyForScholarship);

module.exports = router;