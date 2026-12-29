const express = require('express');
const router = express.Router();
const { getAllMaterials, uploadMaterial } = require('./studyMaterial.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllMaterials)
  .post(protect, uploadMaterial);

module.exports = router;