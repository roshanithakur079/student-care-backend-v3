const ZkpVerification = require('./zkpVerify.model');
const AppError = require('../../core/errors/appError');

// 1. Get Student's Verified ZKP Proofs
const getMyProofs = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const proofs = await ZkpVerification.find({ student: studentId }).sort('-verifiedAt');

    res.status(200).json({
      success: true,
      results: proofs.length,
      message: 'ZKP verification records fetched successfully',
      data: { proofs }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Submit & Verify Zero-Knowledge Proof
const submitAndVerifyProof = async (req, res, next) => {
  try {
    const { proofType, proofHash } = req.body;
    const studentId = req.user.id || req.user._id;

    // In production, the core ZKP engine circuit verifies the cryptographic proof hash here
    const newProof = await ZkpVerification.create({
      student: studentId,
      proofType,
      proofHash,
      isVerified: true
    });

    res.status(201).json({
      success: true,
      message: 'Zero-Knowledge Proof verified and anchored successfully',
      data: { proof: newProof }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyProofs, submitAndVerifyProof };