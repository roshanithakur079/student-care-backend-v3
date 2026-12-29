const mongoose = require('mongoose');

const coShoppingSchema = new mongoose.Schema(
  {
    roomTitle: {
      type: String,
      required: [true, 'Co-shopping room title is required'],
      trim: true
    },
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    targetCount: {
      type: Number,
      required: [true, 'Target buyer count for discount is required']
    },
    originalPrice: {
      type: Number,
      required: [true, 'Original price is required']
    },
    discountedPrice: {
      type: Number,
      required: [true, 'Discounted bulk price is required']
    },
    creator: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    participants: [
      {
        student: {
          type: mongoose.Schema.ObjectId,
          ref: 'User'
        },
        joinedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],
    status: {
      type: String,
      enum: ['Active', 'Target Achieved', 'Closed'],
      default: 'Active'
    }
  },
  { timestamps: true }
);

const CoShoppingRoom = mongoose.model('CoShoppingRoom', coShoppingSchema);

module.exports = CoShoppingRoom;