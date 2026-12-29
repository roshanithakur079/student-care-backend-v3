const MessMenu = require('./messMenu.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Mess Menus
const getAllMenus = async (req, res, next) => {
  try {
    const menus = await MessMenu.find().sort('dayOfWeek');

    res.status(200).json({
      success: true,
      results: menus.length,
      message: 'Mess menus fetched successfully',
      data: { menus }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Add or Update Mess Menu (Admin / Mess Manager)
const createOrUpdateMenu = async (req, res, next) => {
  try {
    const { dayOfWeek, hostelName, breakfast, lunch, dinner, specialNote } = req.body;

    let menu = await MessMenu.findOne({ dayOfWeek, hostelName });

    if (menu) {
      menu.breakfast = breakfast || menu.breakfast;
      menu.lunch = lunch || menu.lunch;
      menu.dinner = dinner || menu.dinner;
      menu.specialNote = specialNote || menu.specialNote;
      await menu.save();
    } else {
      menu = await MessMenu.create({
        dayOfWeek,
        hostelName,
        breakfast,
        lunch,
        dinner,
        specialNote
      });
    }

    res.status(200).json({
      success: true,
      message: 'Mess menu saved successfully',
      data: { menu }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllMenus, createOrUpdateMenu };