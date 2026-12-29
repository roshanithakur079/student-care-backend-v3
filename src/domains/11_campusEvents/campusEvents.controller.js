const CampusEvent = require('./campusEvents.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Upcoming Campus Events
const getAllEvents = async (req, res, next) => {
  try {
    const events = await CampusEvent.find({ eventDate: { $gte: new Date() } }).sort('eventDate');

    res.status(200).json({
      success: true,
      results: events.length,
      message: 'Campus events fetched successfully',
      data: { events }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Register for an Event
const registerForEvent = async (req, res, next) => {
  try {
    const { eventId } = req.body;
    const studentId = req.user.id || req.user._id;

    const event = await CampusEvent.findById(eventId);
    if (!event) {
      return next(new AppError('No event found with this ID', 404));
    }

    // Check if student already registered
    if (event.registeredStudents.includes(studentId)) {
      return next(new AppError('You are already registered for this event', 400));
    }

    event.registeredStudents.push(studentId);
    await event.save();

    res.status(200).json({
      success: true,
      message: 'Successfully registered for the event',
      data: { event }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllEvents, registerForEvent };