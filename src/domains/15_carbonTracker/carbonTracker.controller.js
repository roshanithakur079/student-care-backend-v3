const CarbonLog = require('./carbonTracker.model');
const AppError = require('../../core/errors/appError');

// 1. Get All User Carbon Logs
const getMyCarbonLogs = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const logs = await CarbonLog.find({ user: userId }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: logs.length,
      message: 'Carbon footprint logs fetched successfully',
      data: { logs }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Log New Carbon Emission Activity
const logCarbonActivity = async (req, res, next) => {
  try {
    const { activityType, carbonEmissionKg, description } = req.body;
    const userId = req.user.id || req.user._id;

    const newLog = await CarbonLog.create({
      user: userId,
      activityType,
      carbonEmissionKg,
      description
    });

    res.status(201).json({
      success: true,
      message: 'Carbon activity logged successfully',
      data: { log: newLog }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyCarbonLogs, logCarbonActivity };