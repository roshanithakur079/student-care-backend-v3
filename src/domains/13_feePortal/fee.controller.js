const FeeRecord = require('./fee.model');
const AppError = require('../../core/errors/appError');
const crypto = require('crypto');

// 1. Get Student's Fee Dues and Records
const getMyFees = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const feeRecords = await FeeRecord.find({ student: studentId }).sort('dueDate');

    res.status(200).json({
      success: true,
      results: feeRecords.length,
      message: 'Fee records fetched successfully',
      data: { feeRecords }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Pay Fee / Clear Dues
const payFee = async (req, res, next) => {
  try {
    const { feeRecordId, amount, paymentMethod } = req.body;
    const studentId = req.user.id || req.user._id;

    const feeRecord = await FeeRecord.findOne({ _id: feeRecordId, student: studentId });
    if (!feeRecord) {
      return next(new AppError('No fee record found for this ID', 404));
    }

    const remainingDue = feeRecord.totalAmount - feeRecord.paidAmount;
    if (amount > remainingDue) {
      return next(new AppError(`Amount exceeds remaining due of ${remainingDue}`, 400));
    }

    feeRecord.paidAmount += amount;
    
    if (feeRecord.paidAmount >= feeRecord.totalAmount) {
      feeRecord.status = 'Paid';
    } else {
      feeRecord.status = 'Partial';
    }

    feeRecord.transactionHistory.push({
      transactionId: 'TXN_' + crypto.randomBytes(6).toString('hex').toUpperCase(),
      amountPaid: amount,
      paymentMethod: paymentMethod || 'Online Gateway'
    });

    await feeRecord.save();

    res.status(200).json({
      success: true,
      message: 'Fee payment recorded successfully',
      data: { feeRecord }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyFees, payFee };