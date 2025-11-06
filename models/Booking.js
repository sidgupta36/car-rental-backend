const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car', // Links this to the Car model
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Links this to the User model
    required: true,
  },
  bookingDate: {
    type: Date,
    required: true,
  },
  returnDate: {
    type: Date,
    required: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  // We can add more statuses later, like 'Confirmed' or 'Cancelled'
  status: {
    type: String,
    enum: ['Confirmed', 'Cancelled'],
    default: 'Confirmed',
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);