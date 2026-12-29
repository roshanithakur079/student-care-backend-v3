const User = require('../01_auth/auth.model'); // Agar model ka naam auth.model hai
const AppError = require('../../core/errors/appError');

// Get User Dashboard Profile & Stats
const getDashboardData = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;

    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return next(new AppError('User not found', 404));
    }

    res.status(200).json({
      success: true,
      message: 'Dashboard data fetched successfully',
      data: {
        profile: user,
        stats: {
          activeApplications: 0,
          notificationsCount: 2,
          completedCourses: 0
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardData };