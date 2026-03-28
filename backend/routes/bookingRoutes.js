const express = require('express');
const router = express.Router();
const { bookEvent, getUserBookings, getAllBookings } = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');
const { getUsers } = require('../controllers/adminController');

router.post('/', protect, bookEvent);
router.get('/user', protect, getUserBookings);
router.get('/admin', protect, admin, getAllBookings);
router.get('/admin/users', protect, admin, getUsers);

module.exports = router;
