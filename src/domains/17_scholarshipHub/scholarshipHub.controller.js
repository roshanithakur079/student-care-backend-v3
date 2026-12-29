const Scholarship = require('./scholarshipHub.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Available Scholarships
const getAllScholarships = async (req, res, next) => {
  try {
    const scholarships = await Scholarship.find({ deadline: { $gte: new Date() } }).sort('deadline');

    res.status(200).json({
      success: true,
      results: scholarships.length,
      message: 'Scholarships fetched successfully',
      data: { scholarships }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Apply for a Scholarship
const applyForScholarship = async (req, res, next) => {
  try {
    const { scholarshipId } = req.body;
    const studentId = req.user.id || req.user._id;

    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) {
      return next(new AppError('No scholarship found with this ID', 404));
    }

    // Check if already applied
    const alreadyApplied = scholarship.applicants.some(
      (app) => app.student.toString() === studentId.toString()
    );

    if (alreadyApplied) {
      return next(new AppError('You have already applied for this scholarship', 400));
    }

    scholarship.applicants.push({
      student: studentId,
      status: 'Applied'
    });

    await scholarship.save();

    res.status(200).json({
      success: true,
      message: 'Successfully applied for the scholarship',
      data: { scholarship }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllScholarships, applyForScholarship };