const mongoose = require('mongoose');

const storeProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Product category is required (e.g., Stationery, Lab Equipment)'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Product price is required']
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      default: 0
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    imageUrl: {
      type: String,
      default: ''
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const StoreProduct = mongoose.model('StoreProduct', storeProductSchema);

module.exports = StoreProduct;