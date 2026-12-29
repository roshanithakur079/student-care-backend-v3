const AutoNegotiator = require('./autoNegotiator.model');
const AppError = require('../../core/errors/appError');

// 1. Get All AI Negotiation Logs
const getAllNegotiations = async (req, res, next) => {
  try {
    const negotiations = await AutoNegotiator.find().sort('-createdAt');

    res.status(200).json({
      success: true,
      results: negotiations.length,
      message: 'AI negotiation logs fetched successfully',
      data: { negotiations }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Trigger AI Agent for Negotiation
const startNegotiation = async (req, res, next) => {
  try {
    const { itemName, supplierName, initialQuotedPrice, targetPrice } = req.body;

    // Simulate AI Negotiation Rounds
    const logs = [
      {
        round: 1,
        offerMade: initialQuotedPrice * 0.85,
        supplierResponse: initialQuotedPrice * 0.95,
        message: 'AI agent proposed a 15% reduction. Supplier countered with 5% discount.'
      },
      {
        round: 2,
        offerMade: targetPrice,
        supplierResponse: targetPrice,
        message: 'AI agent matched target price with bulk volume commitment. Deal accepted!'
      }
    ];

    const newNegotiation = await AutoNegotiator.create({
      itemName,
      supplierName,
      initialQuotedPrice,
      targetPrice,
      finalNegotiatedPrice: targetPrice,
      status: 'Successful',
      negotiationLogs: logs
    });

    res.status(201).json({
      success: true,
      message: 'AI Auto-Negotiator successfully completed price negotiation',
      data: { negotiation: newNegotiation }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllNegotiations, startNegotiation };