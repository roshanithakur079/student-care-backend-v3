const express = require('express');
const router = express.Router();
const { getAllAlumni, registerAlumni } = require('./alumni.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllAlumni)
  .post(protect, registerAlumni);

module.exports = router;