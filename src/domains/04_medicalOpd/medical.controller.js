const MedicalOpd = require('./medical.model');
const AppError = require('../../core/errors/appError');

// 1. Book a new Medical OPD appointment
const bookOpdAppointment = async (req, res, next) => {
  try {
    const { symptoms, preferredDate } = req.body;
    const studentId = req.user.id || req.user._id;

    const appointment = await MedicalOpd.create({
      student: studentId,
      symptoms,
      preferredDate
    });

    res.status(201).json({
      success: true,
      message: 'Medical OPD appointment booked successfully',
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Student's OPD Appointments
const getMyAppointments = async (req, res, next) => {
  try {
    const studentId = req.user.id || req.user._id;
    const appointments = await MedicalOpd.find({ student: studentId }).sort('-createdAt');

    res.status(200).json({
      success: true,
      results: appointments.length,
      message: 'Appointments fetched successfully',
      data: { appointments }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { bookOpdAppointment, getMyAppointments };