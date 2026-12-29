const express = require('express');
const router = express.Router();
const { bookOpdAppointment, getMyAppointments } = require('./medical.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .post(protect, bookOpdAppointment)
  .get(protect, getMyAppointments);

module.exports = router;