const Alumni = require('./alumni.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Alumni Network Directory
const getAllAlumni = async (req, res, next) => {
  try {
    const alumniList = await Alumni.find().sort('-graduationYear');

    res.status(200).json({
      success: true,
      results: alumniList.length,
      message: 'Alumni network directory fetched successfully',
      data: { alumniList }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Register/Add Alumni Profile
const registerAlumni = async (req, res, next) => {
  try {
    const newAlumni = await Alumni.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Alumni profile registered successfully',
      data: { alumni: newAlumni }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllAlumni, registerAlumni };