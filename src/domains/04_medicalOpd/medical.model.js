const mongoose = require('mongoose');

const medicalOpdSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    symptoms: {
      type: String,
      required: [true, 'Please describe your symptoms or reason for visit'],
      trim: true
    },
    preferredDate: {
      type: Date,
      required: [true, 'Preferred appointment date is required']
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Pending'
    },
    doctorNotes: {
      type: String,
      trim: true,
      default: ''
    },
    prescribedMedicines: [
      {
        medicineName: String,
        dosage: String,
        duration: String
      }
    ]
  },
  { timestamps: true }
);

const MedicalOpd = mongoose.model('MedicalOpd', medicalOpdSchema);

module.exports = MedicalOpd;