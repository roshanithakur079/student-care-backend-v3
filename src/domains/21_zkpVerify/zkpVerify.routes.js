const express = require('express');
const router = express.Router();
const { getMyProofs, submitAndVerifyProof } = require('./zkpVerify.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getMyProofs)
  .post(protect, submitAndVerifyProof);

module.exports = router;