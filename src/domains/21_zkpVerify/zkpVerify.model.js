const mongoose = require('mongoose');

const zkpVerifySchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    proofType: {
      type: String,
      required: [true, 'Proof type is required (e.g., GPA Above 3.5, Age Above 18)'],
      trim: true
    },
    proofHash: {
      type: String,
      required: [true, 'ZK cryptographic proof hash is required'],
      unique: true,
      trim: true
    },
    isVerified: {
      type: Boolean,
      default: true
    },
    verifiedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

const ZkpVerification = mongoose.model('ZkpVerification', zkpVerifySchema);

module.exports = ZkpVerification;