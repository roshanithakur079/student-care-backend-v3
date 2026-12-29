const mongoose = require('mongoose');

const blockchainLockerSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    credentialTitle: {
      type: String,
      required: [true, 'Credential title is required (e.g., B.Tech Degree Certificate)'],
      trim: true
    },
    issuer: {
      type: String,
      required: [true, 'Issuer name is required (e.g., University Registrar)'],
      trim: true
    },
    transactionHash: {
      type: String,
      required: [true, 'Blockchain transaction hash is required'],
      unique: true,
      trim: true
    },
    smartContractAddress: {
      type: String,
      required: [true, 'Smart contract address is required'],
      trim: true
    },
    issueDate: {
      type: Date,
      default: Date.now
    },
    isVerified: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const BlockchainCredential = mongoose.model('BlockchainCredential', blockchainLockerSchema);

module.exports = BlockchainCredential;