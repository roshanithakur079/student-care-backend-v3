const express = require('express');
const router = express.Router();
const { getAllBooks, issueBook } = require('./digitalLibrary.controller');
const { protect } = require('../../core/security/security.middleware');

router.route('/')
  .get(protect, getAllBooks);

router.route('/issue')
  .post(protect, issueBook);

module.exports = router;