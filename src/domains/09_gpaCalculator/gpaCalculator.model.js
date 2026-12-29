const mongoose = require('mongoose');

const gpaSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    semester: {
      type: String,
      required: [true, 'Semester info is required (e.g., Sem 1)'],
      trim: true
    },
    courses: [
      {
        courseName: {
          type: String,
          required: true,
          trim: true
        },
        credits: {
          type: Number,
          required: true
        },
        gradePoint: {
          type: Number,
          required: true
        }
      }
    ],
    gpa: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

const GpaRecord = mongoose.model('GpaRecord', gpaSchema);

module.exports = GpaRecord;