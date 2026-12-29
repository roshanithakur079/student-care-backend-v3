const Book = require('./digitalLibrary.model');
const AppError = require('../../core/errors/appError');

// 1. Get All Library Books Catalog
const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort('title');

    res.status(200).json({
      success: true,
      results: books.length,
      message: 'Library books catalog fetched successfully',
      data: { books }
    });
  } catch (error) {
    next(error);
  }
};

// 2. Issue a Book to Student
const issueBook = async (req, res, next) => {
  try {
    const { bookId, dueDate } = req.body;
    const studentId = req.user.id || req.user._id;

    const book = await Book.findById(bookId);
    if (!book) {
      return next(new AppError('No book found with this ID', 404));
    }

    if (book.availableCopies <= 0) {
      return next(new AppError('Sorry, this book is currently out of stock', 400));
    }

    book.availableCopies -= 1;
    book.issuedTo.push({
      student: studentId,
      dueDate: dueDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // Default 14 days
    });

    await book.save();

    res.status(200).json({
      success: true,
      message: 'Book issued successfully',
      data: { book }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllBooks, issueBook };