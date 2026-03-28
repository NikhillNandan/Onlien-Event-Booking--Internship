const User = require('../models/User');

// @desc    Get all users (Admin only)
// @route   GET /api/admin/users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
