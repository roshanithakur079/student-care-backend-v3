const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Scholarship title is required'],
      trim: true
    },
    provider: {
      type: String,
      required: [true, 'Provider or organization name is required'],
      trim: true
    },
    awardAmount: {
      type: String,
      required: [true, 'Award amount or grant description is required'],
      trim: true
    },
    deadline: {
      type: Date,
      required: [true, 'Application deadline is required']
    },
    eligibilityCriteria: {
      type: String,
      required: [true, 'Eligibility criteria details are required'],
      trim: true
    },
    applicationUrl: {
      type: String,
      required: [true, 'Application link is required'],
      trim: true
    },
    applicants: [
      {
        student: {
          type: mongoose.Schema.ObjectId,
          ref: 'User'
        },
        appliedAt: {
          type: Date,
          default: Date.now
        },
        status: {
          type: String,
          enum: ['Applied', 'Under Review', 'Awarded', 'Rejected'],
          default: 'Applied'
        }
      }
    ]
  },
  { timestamps: true }
);

const Scholarship = mongoose.model('Scholarship', scholarshipSchema);

module.exports = Scholarship;