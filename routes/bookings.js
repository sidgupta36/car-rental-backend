const router = require('express').Router();
const Booking = require('../models/Booking');
const Car = require('../models/Car'); // We need this to update car availability
const { verifyToken } = require('./verifyToken');

// --- Create a New Booking ---
// POST /api/bookings/book
router.post('/book', verifyToken, async (req, res) => {
  try {
    const { car, user, bookingDate, returnDate, totalPrice } = req.body;

    // Create the new booking
    const newBooking = new Booking({
      car,
      user,
      bookingDate,
      returnDate,
      totalPrice,
      status: 'Confirmed' // Let's auto-confirm for now
    });

    const savedBooking = await newBooking.save();

    // After booking, let's mark the car as unavailable
    // (In a real app, you'd check for date overlaps)
    await Car.findByIdAndUpdate(car, { isAvailable: false });

    res.status(201).json(savedBooking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create booking.', error: err });
  }
});

// --- Get All Bookings for a Specific User ---
// GET /api/bookings/my-bookings/:userId
router.get('/my-bookings/:userId', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId })
      .populate('car') // This is magic! It replaces the car ID with the actual car object
      .sort({ createdAt: -1 }); // Show newest first

    res.status(200).json(bookings);
  } catch (err){
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch bookings.', error: err });
  }
});

// --- Cancel a Booking ---
// PUT /api/bookings/cancel/:bookingId
router.put('/cancel/:bookingId', verifyToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'You are not authorized to cancel this booking' });
    }

    booking.status = 'Cancelled';
    await booking.save();

    await Car.findByIdAndUpdate(booking.car, { isAvailable: true });

    res.status(200).json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to cancel booking.', error: err });
  }
});

module.exports = router;