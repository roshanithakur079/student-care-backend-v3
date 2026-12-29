const mongoose = require('mongoose');

const laundrySchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    serviceType: {
      type: String,
      required: [true, 'Service type is required (e.g., Wash & Fold, Dry Cleaning, Ironing)'],
      trim: true
    },
    garmentCount: {
      type: Number,
      required: [true, 'Garment count is required']
    },
    pickupDate: {
      type: Date,
      required: [true, 'Pickup date is required']
    },
    slotTime: {
      type: String,
      required: [true, 'Slot time is required (e.g., 10:00 AM - 12:00 PM)'],
      trim: true
    },
    status: {
      type: String,
      enum: ['Requested', 'Picked Up', 'In Processing', 'Out for Delivery', 'Completed'],
      default: 'Requested'
    }
  },
  { timestamps: true }
);

const LaundryOrder = mongoose.model('LaundryOrder', laundrySchema);

module.exports = LaundryOrder;