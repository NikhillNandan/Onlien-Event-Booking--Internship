const Event = require('../models/Event');

// @desc    Create new event (Admin only)
// @route   POST /api/events
exports.createEvent = async (req, res) => {
  const { title, description, category, date, price, capacity } = req.body;
  try {
    const event = await Event.create({ title, description, category, date, price, capacity });
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Get all events
// @route   GET /api/events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.findAll();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// @desc    Update an event (Admin only)
// @route   PUT /api/events/:id
exports.updateEvent = async (req, res) => {
  const { title, description, category, date, price, capacity } = req.body;
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    await event.update({ title, description, category, date, price, capacity });
    res.json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Delete an event (Admin only)
// @route   DELETE /api/events/:id
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    await event.destroy();
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
