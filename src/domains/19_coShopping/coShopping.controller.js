const CoShoppingRoom = require('./coShopping.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Active Co-Shopping Rooms
const getActiveRooms = async (req, res, next) => {
  try {
    const rooms = await CoShoppingRoom.find({ status: 'Active' }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: rooms.length,
      message: 'Active co-shopping rooms fetched successfully',
      data: { rooms }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Create New Co-Shopping Room
const createRoom = async (req, res, next) => {
  try {
    const { roomTitle, productName, targetCount, originalPrice, discountedPrice } = req.body;
    const userId = req.user.id || req.user._id;

    const newRoom = await CoShoppingRoom.create({
      roomTitle,
      productName,
      targetCount,
      originalPrice,
      discountedPrice,
      creator: userId,
      participants: [{ student: userId }]
    });

    res.status(201).json({
      success: true,
      message: 'Co-shopping room created successfully',
      data: { room: newRoom }
    });
  } catch (error) {
    next(error);
  }
};

// 3. Join Co-Shopping Room (Triggers Bulk Sync Logic)
const joinRoom = async (req, res, next) => {
  try {
    const { roomId } = req.body;
    const userId = req.user.id || req.user._id;

    const room = await CoShoppingRoom.findById(roomId);
    if (!room) {
      return next(new AppError('No co-shopping room found with this ID', 404));
    }

    if (room.status !== 'Active') {
      return next(new AppError('This co-shopping room is no longer active', 400));
    }

    const alreadyJoined = room.participants.some(
      (p) => p.student.toString() === userId.toString()
    );

    if (alreadyJoined) {
      return next(new AppError('You have already joined this room', 400));
    }

    room.participants.push({ student: userId });

    // Check if target count hit for dynamic bulk price unlock
    if (room.participants.length >= room.targetCount) {
      room.status = 'Target Achieved';
    }

    await room.save();

    res.status(200).json({
      success: true,
      message: 'Successfully joined co-shopping room',
      data: { room }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getActiveRooms, createRoom, joinRoom };