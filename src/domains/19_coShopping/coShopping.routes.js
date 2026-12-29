const express = require('express');
const router = express.Router();
const { getActiveRooms, createRoom, joinRoom } = require('./coShopping.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getActiveRooms)
  .post(protect, createRoom);

router.route('/join')
  .post(protect, joinRoom);

module.exports = router;