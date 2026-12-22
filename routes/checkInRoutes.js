// Defines routes for checking in attendees and viewing event check-in records.

const express = require("express");
const router = express.Router();

const {
  checkInAttendee,
  getEventCheckIns,
} = require("../controllers/checkInController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// All check-in routes require organizer authentication
router.use(protect, allowRoles("ORGANIZER"));

// Check in an attendee using their ticket ID
router.post("/", checkInAttendee);

// Get check-in records for a specific event
router.get("/event/:eventId", getEventCheckIns);

module.exports = router;