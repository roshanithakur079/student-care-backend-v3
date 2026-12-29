const mongoose = require('mongoose');

const predictivePrefetchSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required']
    },
    predictedAction: {
      type: String,
      required: [true, 'Predicted user action is required (e.g., View Timetable, Open Exam Results)'],
      trim: true
    },
    cacheHitRate: {
      type: Number,
      default: 99.5 // Percentage cache efficiency
    },
    latencySavedMs: {
      type: Number,
      default: 42 // Milliseconds saved
    },
    status: {
      type: String,
      enum: ['Pre-fetched', 'Served from Cache', 'Expired'],
      default: 'Pre-fetched'
    }
  },
  { timestamps: true }
);

const PredictivePrefetch = mongoose.model('PredictivePrefetch', predictivePrefetchSchema);

module.exports = PredictivePrefetch;