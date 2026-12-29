const mongoose = require('mongoose');

const codeReviewerSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    language: {
      type: String,
      required: [true, 'Programming language is required (e.g., JavaScript, Python, C++)'],
      trim: true
    },
    codeSnippet: {
      type: String,
      required: [true, 'Code snippet is required']
    },
    aiScore: {
      type: Number,
      default: 85 // Quality score out of 100
    },
    reviewComments: [
      {
        type: String,
        trim: true
      }
    ],
    status: {
      type: String,
      enum: ['Reviewed', 'Pending Security Audit'],
      default: 'Reviewed'
    }
  },
  { timestamps: true }
);

const CodeReview = mongoose.model('CodeReview', codeReviewerSchema);

module.exports = CodeReview;