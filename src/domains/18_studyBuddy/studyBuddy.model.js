const mongoose = require('mongoose');

const studyBuddySchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required'],
      unique: true
    },
    subjects: {
      type: [String],
      required: [true, 'At least one subject of interest is required']
    },
    studyGoal: {
      type: String,
      required: [true, 'Study goal is required (e.g., Exam Prep, Hackathon, Coding Practice)'],
      trim: true
    },
    preferredMode: {
      type: String,
      enum: ['Online', 'Offline', 'Both'],
      default: 'Both'
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const StudyBuddyProfile = mongoose.model('StudyBuddyProfile', studyBuddySchema);

module.exports = StudyBuddyProfile;