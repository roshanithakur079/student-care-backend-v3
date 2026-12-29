const express = require('express');
const router = express.Router();
const { getDashboardData } = require('./dashboard.controller');
const { protect } = require('../../core/security/security.middleware');

// Protected Route: Sirf token wala user hi access kar sakega
router.get('/', protect, getDashboardData);

module.exports = router;