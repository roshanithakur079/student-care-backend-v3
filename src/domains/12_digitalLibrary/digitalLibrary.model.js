const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required'],
      trim: true
    },
    author: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true
    },
    isbn: {
      type: String,
      required: [true, 'ISBN is required'],
      unique: true,
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required (e.g., Computer Science, Mathematics)'],
      trim: true
    },
    totalCopies: {
      type: Number,
      required: [true, 'Total copies count is required'],
      default: 1
    },
    availableCopies: {
      type: Number,
      required: [true, 'Available copies count is required'],
      default: 1
    },
    issuedTo: [
      {
        student: {
          type: mongoose.Schema.ObjectId,
          ref: 'User'
        },
        issueDate: {
          type: Date,
          default: Date.now
        },
        dueDate: {
          type: Date,
          required: true
        }
      }
    ]
  },
  { timestamps: true }
);

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;