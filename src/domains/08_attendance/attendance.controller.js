const Attendance = require('./attendance.model');
const AppError = require('../../core/errors/appError');

// 1. Mark Attendance (Faculty / Admin)
const markAttendance = async (req, res, next) => {
  try {
    const { student, subject, date, status } = req.body;
    const markerId = req.user.id || req.user._id;

    const attendanceRecord = await Attendance.create({
      student,
      subject,
      date: date || Date.now(),
      status,
      markedBy: markerId
    });

    res.status(201).json({
      success: true,
      message: 'Attendance marked successfully',
      data: { attendance: attendanceRecord }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Student's Own Attendance Records
const getMyAttendance = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const records = await Attendance.find({ student: studentId }).sort('-date');

    res.status(200).json({
      success: true,
      results: records.length,
      message: 'Attendance records fetched successfully',
      data: { records }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { markAttendance, getMyAttendance };