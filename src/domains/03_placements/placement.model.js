const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      default: 'Mathura / Remote'
    },
    type: {
      type: String,
      enum: ['Job', 'Internship'],
      required: [true, 'Please specify if it is a Job or Internship']
    },
    packageOrStipend: {
      type: String,
      required: [true, 'Salary or Stipend details are required']
    },
    description: {
      type: String,
      required: [true, 'Job description is required']
    },
    deadline: {
      type: Date,
      required: [true, 'Application deadline is required']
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
          enum: ['Applied', 'Shortlisted', 'Rejected', 'Selected'],
          default: 'Applied'
        }
      }
    ],
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Placement = mongoose.model('Placement', placementSchema);

module.exports = Placement; 