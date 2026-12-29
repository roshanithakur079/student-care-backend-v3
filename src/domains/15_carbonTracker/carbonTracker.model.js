const mongoose = require('mongoose');

const carbonTrackerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required']
    },
    activityType: {
      type: String,
      required: [true, 'Activity type is required (e.g., Transport, Electricity, Waste)'],
      trim: true
    },
    carbonEmissionKg: {
      type: Number,
      required: [true, 'Carbon emission amount in KG is required']
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    offsetStatus: {
      type: String,
      enum: ['Pending', 'Offset'],
      default: 'Pending'
    }
  },
  { timestamps: true }
);

const CarbonLog = mongoose.model('CarbonLog', carbonTrackerSchema);

module.exports = CarbonLog;