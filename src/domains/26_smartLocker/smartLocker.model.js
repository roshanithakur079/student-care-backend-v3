const mongoose = require('mongoose');

const smartLockerSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    itemTitle: {
      type: String,
      required: [true, 'Item title or courier description is required'],
      trim: true
    },
    lockerNumber: {
      type: String,
      required: [true, 'Locker number is required'],
      trim: true
    },
    accessPin: {
      type: String,
      required: [true, 'Secure pickup access PIN is required'],
      trim: true
    },
    status: {
      type: String,
      enum: ['Available for Pickup', 'Picked Up', 'Expired'],
      default: 'Available for Pickup'
    }
  },
  { timestamps: true }
);

const SmartLocker = mongoose.model('SmartLocker', smartLockerSchema);

module.exports = SmartLocker;