const mongoose = require('mongoose');

const autoNegotiatorSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item or service name is required'],
      trim: true
    },
    supplierName: {
      type: String,
      required: [true, 'Supplier name is required'],
      trim: true
    },
    initialQuotedPrice: {
      type: Number,
      required: [true, 'Initial quoted price is required']
    },
    targetPrice: {
      type: Number,
      required: [true, 'Target budget price is required']
    },
    finalNegotiatedPrice: {
      type: Number,
      default: null
    },
    status: {
      type: String,
      enum: ['In Progress', 'Successful', 'Failed'],
      default: 'In Progress'
    },
    negotiationLogs: [
      {
        round: Number,
        offerMade: Number,
        supplierResponse: Number,
        message: String,
        timestamp: {
          type: Date,
          default: Date.now
        }
      }
    ]
  },
  { timestamps: true }
);

const AutoNegotiator = mongoose.model('AutoNegotiator', autoNegotiatorSchema);

module.exports = AutoNegotiator;