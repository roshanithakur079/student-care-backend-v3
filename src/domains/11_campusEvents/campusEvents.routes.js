const express = require('express');
const router = express.Router();
const { getAllEvents, registerForEvent } = require('./campusEvents.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllEvents);

router.route('/register')
  .post(protect, registerForEvent);

module.exports = router;