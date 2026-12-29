const mongoose = require('mongoose');

const gatePassSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    reason: {
      type: String,
      required: [true, 'Reason for leaving campus is required'],
      trim: true
    },
    outTime: {
      type: Date,
      required: [true, 'Expected out time is required']
    },
    inTime: {
      type: Date,
      required: [true, 'Expected return in time is required']
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Exited', 'Completed'],
      default: 'Pending'
    },
    approvedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      default: null
    },
    qrCodeToken: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

const GatePass = mongoose.model('GatePass', gatePassSchema);

module.exports = GatePass;