const CodeReview = require('./codeReviewer.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Code Review Reports for Student
const getMyCodeReviews = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const reviews = await CodeReview.find({ student: studentId }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: reviews.length,
      message: 'Code review reports fetched successfully',
      data: { reviews }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Submit Code for AI Review & Sandbox Audit
const submitCodeForReview = async (req, res, next) => {
  try {
    const { language, codeSnippet } = req.body;
    const studentId = req.user.id || req.user._id;

    // Simulate AI Code Analysis and Security Audit
    const comments = [
      'Code structure follows clean architecture principles.',
      'Recommended: Add input sanitization to prevent potential injection vulnerabilities.',
      'Performance: Time complexity is optimal O(n).'
    ];

    const newReview = await CodeReview.create({
      student: studentId,
      language,
      codeSnippet,
      aiScore: 92,
      reviewComments: comments,
      status: 'Reviewed'
    });

    res.status(201).json({
      success: true,
      message: 'AI Code Reviewer successfully audited snippet',
      data: { review: newReview }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyCodeReviews, submitCodeForReview };