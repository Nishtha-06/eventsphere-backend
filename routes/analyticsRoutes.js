// Defines routes for retrieving organizer and event analytics.

const express = require("express");
const router = express.Router();

const {
  getSingleEventAnalytics,
  getOrganizerAnalytics,
} = require("../controllers/analyticsController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// All analytics routes require organizer authentication
router.use(protect, allowRoles("ORGANIZER"));

// Get analytics for all organizer events
router.get("/", getOrganizerAnalytics);

// Get analytics for a specific event
router.get("/event/:eventId", getSingleEventAnalytics);

module.exports = router;