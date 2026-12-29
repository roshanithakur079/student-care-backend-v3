const mongoose = require('mongoose');

const mentalWellnessSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    isAnonymous: {
      type: Boolean,
      default: true
    },
    queryOrTopic: {
      type: String,
      required: [true, 'Query or session topic is required'],
      trim: true
    },
    counselorNotes: {
      type: String,
      trim: true,
      default: 'Pending session'
    },
    sessionDate: {
      type: Date,
      required: [true, 'Session date is required']
    },
    status: {
      type: String,
      enum: ['Requested', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Requested'
    }
  },
  { timestamps: true }
);

const MentalWellness = mongoose.model('MentalWellness', mentalWellnessSchema);

module.exports = MentalWellness;