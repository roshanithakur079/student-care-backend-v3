const GpaRecord = require('./gpaCalculator.model');
const AppError = require('../../core/errors/appError');

// 1. Calculate and Save Semester GPA
const calculateGpa = async (req, res, next) => {
  try {
    const { semester, courses } = req.body;
    const studentId = req.user.id || req.user._id;

    if (!courses || courses.length === 0) {
      return next(new AppError('Please provide course details with credits and grade points', 400));
    }

    // GPA Calculation: Sum of (credits * gradePoint) / Total credits
    let totalCredits = 0;
    let totalWeightedPoints = 0;

    courses.forEach((course) => {
      totalCredits += course.credits;
      totalWeightedPoints += course.credits * course.gradePoint;
    });

    const gpa = totalCredits > 0 ? Number((totalWeightedPoints / totalCredits).toFixed(2)) : 0;

    const record = await GpaRecord.create({
      student: studentId,
      semester,
      courses,
      gpa
    });

    res.status(201).json({
      success: true,
      message: 'GPA calculated and saved successfully',
      data: { record }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Student's GPA Records
const getMyGpaRecords = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const records = await GpaRecord.find({ student: studentId }).sort('semester');

    res.status(200).json({
      success: true,
      results: records.length,
      message: 'GPA records fetched successfully',
      data: { records }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { calculateGpa, getMyGpaRecords };