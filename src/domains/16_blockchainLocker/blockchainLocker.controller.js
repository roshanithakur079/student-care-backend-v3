const BlockchainCredential = require('./blockchainLocker.model');
const AppError = require('../../core/errors/appError');

// 1. Get Student's Blockchain Credentials
const getMyCredentials = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const credentials = await BlockchainCredential.find({ student: studentId }).sort('-issueDate');

    res.status(200).json({
      success: true,
      results: credentials.length,
      message: 'Blockchain credentials fetched successfully',
      data: { credentials }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Add / Store Verified Credential on Ledger (Admin / Registrar)
const storeCredential = async (req, res, next) => {
  try {
    const { student, credentialTitle, issuer, transactionHash, smartContractAddress } = req.body;

    const newCredential = await BlockchainCredential.create({
      student,
      credentialTitle,
      issuer,
      transactionHash,
      smartContractAddress
    });

    res.status(201).json({
      success: true,
      message: 'Credential successfully anchored on blockchain locker',
      data: { credential: newCredential }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyCredentials, storeCredential };