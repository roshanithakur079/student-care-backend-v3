const GatePass = require('./gatePass.model');
const AppError = require('../../core/errors/appError');
const crypto = require('crypto');

// 1. Request a new Gate Pass
const requestGatePass = async (req, res, next) => {
  try {
    const { reason, outTime, inTime } = req.body;
    const studentId = req.user.id || req.user._id;

    // Unique QR token generate karein verification ke liye
    const qrCodeToken = crypto.randomBytes(16).toString('hex');

    const gatePass = await GatePass.create({
      student: studentId,
      reason,
      outTime,
      inTime,
      qrCodeToken
    });

    res.status(201).json({
      success: true,
      message: 'Gate pass requested successfully',
      data: { gatePass }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Student's Gate Passes
const getMyGatePasses = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const gatePasses = await GatePass.find({ student: studentId }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: gatePasses.length,
      message: 'Gate passes fetched successfully',
      data: { gatePasses }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { requestGatePass, getMyGatePasses };