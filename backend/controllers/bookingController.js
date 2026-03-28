const Booking = require('../models/Booking');
const Event = require('../models/Event');
const User = require('../models/User');

// @desc    Book a ticket
// @route   POST /api/bookings
exports.bookEvent = async (req, res) => {
  const { event_id } = req.body;
  const user_id = req.user.id; // user is added by auth middleware

  try {
    const event = await Event.findByPk(event_id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.booked >= event.capacity) {
      return res.status(400).json({ message: 'Event fully booked' });
    }

    const booking = await Booking.create({ user_id, event_id });
    
    // Increment the 'booked' field correctly with Sequelize
    await event.increment('booked', { by: 1 });
    
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Get user bookings
// @route   GET /api/users/bookings
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({ 
      where: { user_id: req.user.id },
      include: [
        { model: Event }
      ]
    });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all users and bookings (Admin only)
// @route   GET /api/bookings/admin
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        { model: Event },
        { model: User, attributes: ['name', 'email'] }
      ]
    });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
