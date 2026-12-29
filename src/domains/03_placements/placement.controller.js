const Placement = require('./placement.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Active Jobs & Internships
const getAllPlacements = async (req, res, next) => {
  try {
    const placements = await Placement.find({ isActive: true }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: placements.length,
      message: 'Placements fetched successfully',
      data: { placements }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Create a Job or Internship (Admin ya System ke liye)
const createPlacement = async (req, res, next) => {
  try {
    const newPlacement = await Placement.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Job/Internship created successfully',
      data: { placement: newPlacement }
    });
  } catch (error) {
    next(error);
  }
};

// 3. Apply for a Job or Internship
const applyForPlacement = async (req, res, next) => {
  try {
    const jobId = req.params.id;
    const studentId = req.user.id || req.user._id;

    const placement = await Placement.findById(jobId);

    if (!placement) {
      return next(new AppError('Job or internship not found', 404));
    }

    // Check karein kya student pehle hi apply kar chuka hai?
    const alreadyApplied = placement.applicants.some(
      (app) => app.student.toString() === studentId.toString()
    );

    if (alreadyApplied) {
      return next(new AppError('You have already applied for this position', 400));
    }

    // Student ko applicants list mein add karein
    placement.applicants.push({ student: studentId });
    await placement.save();

    res.status(200).json({
      success: true,
      message: 'Successfully applied for the position!',
      data: { placement }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllPlacements, createPlacement, applyForPlacement };