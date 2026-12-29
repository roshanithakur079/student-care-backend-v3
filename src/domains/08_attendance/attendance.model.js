const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required']
    },
    subject: {
      type: String,
      required: [true, 'Subject name is required'],
      trim: true
    },
    date: {
      type: Date,
      required: [true, 'Attendance date is required'],
      default: Date.now
    },
    status: {
      type: String,
      enum: ['Present', 'Absent', 'Late', 'Excused'],
      default: 'Present'
    },
    markedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Marker reference (faculty/admin) is required']
    }
  },
  { timestamps: true }
);

const Attendance = mongoose.model('Attendance', attendanceSchema);

module.exports = Attendance;