const StoreProduct = require('./store.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Available Store Products
const getAllProducts = async (req, res, next) => {
  try {
    const products = await StoreProduct.find({ isAvailable: true }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: products.length,
      message: 'Store products fetched successfully',
      data: { products }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Add New Product (Admin / Store Manager)
const createProduct = async (req, res, next) => {
  try {
    const newProduct = await StoreProduct.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Product added to campus store successfully',
      data: { product: newProduct }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllProducts, createProduct };