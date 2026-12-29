const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    feeType: {
      type: String,
      required: [true, 'Fee type is required (e.g., Tuition, Hostel, Examination)'],
      trim: true
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total fee amount is required']
    },
    paidAmount: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ['Pending', 'Partial', 'Paid'],
      default: 'Pending'
    },
    dueDate: {
      type: Date,
      required: [true, 'Due date is required']
    },
    transactionHistory: [
      {
        transactionId: String,
        amountPaid: Number,
        paymentDate: {
          type: Date,
          default: Date.now
        },
        paymentMethod: String
      }
    ]
  },
  { timestamps: true }
);

const FeeRecord = mongoose.model('FeeRecord', feeSchema);

module.exports = FeeRecord;