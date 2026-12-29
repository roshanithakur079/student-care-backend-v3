const express = require('express');
const router = express.Router();
const { getAllPlacements, applyForPlacement } = require('./placement.controller');
const { protect } = require('../../core/security/security.middleware');

// Public ya Protected: Saari jobs dekhne ke liye (login zarouri kar sakte hain ya open rakh sakte hain)
router.get('/', protect, getAllPlacements);

// Protected: Kisi job ke liye apply karne ke liye
router.post('/:id/apply', protect, applyForPlacement);

module.exports = router;