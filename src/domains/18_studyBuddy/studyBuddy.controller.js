const StudyBuddyProfile = require('./studyBuddy.model');
const AppError = require('../../core/errors/appError');

// 1. Find Matching Study Peers (Based on matching subjects)
const findPeers = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const myProfile = await StudyBuddyProfile.findOne({ student: studentId });

    let query = { student: { $ne: studentId }, isAvailable: true };

    if (myProfile && myProfile.subjects && myProfile.subjects.length > 0) {
      // Find peers who share at least one subject
      query.subjects = { $in: myProfile.subjects };
    }

    const peers = await StudyBuddyProfile.find(query).populate('student', 'name email');

    res.status(200).json({
      success: true,
      results: peers.length,
      message: 'Matching study buddies fetched successfully',
      data: { peers }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Create or Update Study Buddy Profile
const updateProfile = async (req, res, next) => {
  try {
    const { subjects, studyGoal, preferredMode, isAvailable } = req.body;
    const studentId = req.user.id || req.user._id;

    let profile = await StudyBuddyProfile.findOne({ student: studentId });

    if (profile) {
      profile.subjects = subjects || profile.subjects;
      profile.studyGoal = studyGoal || profile.studyGoal;
      profile.preferredMode = preferredMode || profile.preferredMode;
      profile.isAvailable = isAvailable !== undefined ? isAvailable : profile.isAvailable;
      await profile.save();
    } else {
      profile = await StudyBuddyProfile.create({
        student: studentId,
        subjects,
        studyGoal,
        preferredMode,
        isAvailable
      });
    }

    res.status(200).json({
      success: true,
      message: 'Study buddy profile updated successfully',
      data: { profile }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { findPeers, updateProfile };