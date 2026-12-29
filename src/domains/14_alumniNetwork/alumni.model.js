const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Alumni name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true
    },
    graduationYear: {
      type: Number,
      required: [true, 'Graduation year is required']
    },
    degree: {
      type: String,
      required: [true, 'Degree program is required'],
      trim: true
    },
    currentCompany: {
      type: String,
      required: [true, 'Current company/organization is required'],
      trim: true
    },
    jobTitle: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true
    },
    linkedInUrl: {
      type: String,
      trim: true,
      default: ''
    },
    isAvailableForMentorship: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Alumni = mongoose.model('Alumni', alumniSchema);

module.exports = Alumni;