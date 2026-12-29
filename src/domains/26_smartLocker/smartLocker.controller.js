const SmartLocker = require('./smartLocker.model');
const AppError = require('../../core/errors/appError');

// 1. Get Student's Locker Items / Couriers
const getMyLockers = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const lockers = await SmartLocker.find({ student: studentId }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: lockers.length,
      message: 'Smart locker courier items fetched successfully',
      data: { lockers }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Add Courier / Micro-Gig Item to Smart Locker (Admin / Courier Service)
const storeInLocker = async (req, res, next) => {
  try {
    const { student, itemTitle, lockerNumber, accessPin } = req.body;

    const newLockerItem = await SmartLocker.create({
      student,
      itemTitle,
      lockerNumber,
      accessPin,
      status: 'Available for Pickup'
    });

    res.status(201).json({
      success: true,
      message: 'Item successfully placed in smart locker',
      data: { lockerItem: newLockerItem }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyLockers, storeInLocker };