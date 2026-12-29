const mongoose = require('mongoose');

const messMenuSchema = new mongoose.Schema(
  {
    dayOfWeek: {
      type: String,
      required: [true, 'Day of the week is required (e.g., Monday)'],
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    hostelName: {
      type: String,
      required: [true, 'Hostel name is required'],
      trim: true
    },
    breakfast: {
      type: [String],
      required: [true, 'Breakfast items are required']
    },
    lunch: {
      type: [String],
      required: [true, 'Lunch items are required']
    },
    dinner: {
      type: [String],
      required: [true, 'Dinner items are required']
    },
    specialNote: {
      type: String,
      trim: true,
      default: ''
    }
  },
  { timestamps: true }
);

const MessMenu = mongoose.model('MessMenu', messMenuSchema);

module.exports = MessMenu;