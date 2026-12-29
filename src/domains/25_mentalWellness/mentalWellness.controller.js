const MentalWellness = require('./mentalWellness.model');
const AppError = require('../../core/errors/appError');

// 1. Get Student's Wellness Sessions
const getMyWellnessSessions = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const sessions = await MentalWellness.find({ student: studentId }).sort('-sessionDate');

    res.status(200).json({
      success: true,
      results: sessions.length,
      message: 'Mental wellness sessions fetched successfully',
      data: { sessions }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Book Confidential Counseling Session
const bookWellnessSession = async (req, res, next) => {
  try {
    const { isAnonymous, queryOrTopic, sessionDate } = req.body;
    const studentId = req.user.id || req.user._id;

    const newSession = await MentalWellness.create({
      student: studentId,
      isAnonymous: isAnonymous !== undefined ? isAnonymous : true,
      queryOrTopic,
      sessionDate,
      status: 'Requested'
    });

    res.status(201).json({
      success: true,
      message: 'Mental wellness counseling session booked securely and confidentially',
      data: { session: newSession }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyWellnessSessions, bookWellnessSession };