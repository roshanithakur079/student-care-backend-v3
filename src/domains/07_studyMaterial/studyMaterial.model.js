const mongoose = require('mongoose');

const studyMaterialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Material title is required'],
      trim: true
    },
    subject: {
      type: String,
      required: [true, 'Subject name is required'],
      trim: true
    },
    semester: {
      type: String,
      required: [true, 'Semester is required (e.g., Sem 3)'],
      trim: true
    },
    fileUrl: {
      type: String,
      required: [true, 'File URL or PDF link is required']
    },
    uploadedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    downloadsCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

const StudyMaterial = mongoose.model('StudyMaterial', studyMaterialSchema);

module.exports = StudyMaterial;