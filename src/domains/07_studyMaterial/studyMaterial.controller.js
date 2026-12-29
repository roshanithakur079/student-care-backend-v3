const StudyMaterial = require('./studyMaterial.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Study Materials
const getAllMaterials = async (req, res, next) => {
  try {
    const materials = await StudyMaterial.find().sort('-createdAt');

    res.status(200).json({
      success: true,
      results: materials.length,
      message: 'Study materials fetched successfully',
      data: { materials }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Upload New Study Material
const uploadMaterial = async (req, res, next) => {
  try {
    const { title, subject, semester, fileUrl, description } = req.body;
    const userId = req.user.id || req.user._id;

    const newMaterial = await StudyMaterial.create({
      title,
      subject,
      semester,
      fileUrl,
      description,
      uploadedBy: userId
    });

    res.status(201).json({
      success: true,
      message: 'Study material uploaded successfully',
      data: { material: newMaterial }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllMaterials, uploadMaterial };