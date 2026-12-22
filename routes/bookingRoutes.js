// Defines routes for creating, viewing, and cancelling event bookings.

const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
} = require("../controllers/bookingController");

const protect = require("../middleware/authMiddleware");
const validate = require("../middleware/validationMiddleware");
const { createBookingSchema } = require("../validators/bookingValidator");

// All booking routes require authentication
router.use(protect);

// Create a new booking
router.post("/", validate(createBookingSchema), createBooking);

// Get all bookings of the logged-in user
router.get("/", getMyBookings);

// Get a specific booking
router.get("/:bookingId", getBookingById);

// Cancel a booking
router.patch("/:bookingId/cancel", cancelBooking);

module.exports = router;