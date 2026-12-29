const mongoose = require('mongoose');

const campusEventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required (e.g., Cultural, Technical, Sports)'],
      trim: true
    },
    eventDate: {
      type: Date,
      required: [true, 'Event date is required']
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true
    },
    organizer: {
      type: String,
      required: [true, 'Organizer club or department is required'],
      trim: true
    },
    registeredStudents: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      }
    ]
  },
  { timestamps: true }
);

const CampusEvent = mongoose.model('CampusEvent', campusEventSchema);

module.exports = CampusEvent;