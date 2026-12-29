const LaundryOrder = require('./laundry.model');
const AppError = require('../../core/errors/appError');

// 1. Get Student's Laundry Orders
const getMyLaundryOrders = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const orders = await LaundryOrder.find({ student: studentId }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: orders.length,
      message: 'Laundry orders fetched successfully',
      data: { orders }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Create New Laundry Request / Slot Booking
const bookLaundrySlot = async (req, res, next) => {
  try {
    const { serviceType, garmentCount, pickupDate, slotTime } = req.body;
    const studentId = req.user.id || req.user._id;

    const newOrder = await LaundryOrder.create({
      student: studentId,
      serviceType,
      garmentCount,
      pickupDate,
      slotTime,
      status: 'Requested'
    });

    res.status(201).json({
      success: true,
      message: 'Laundry slot booked successfully',
      data: { order: newOrder }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyLaundryOrders, bookLaundrySlot };