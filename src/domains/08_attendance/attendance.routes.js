const express = require('express');
const router = express.Router();
const { markAttendance, getMyAttendance } = require('./attendance.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyAttendance)
  .post(protect, markAttendance);

module.exports = router;