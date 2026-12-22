// Defines organizer profile and event management routes.

const express = require("express");
const router = express.Router();

const {
  getOrganizerProfile,
  updateOrganizerProfile,
  getMyEvents,
} = require("../controllers/organizerController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// All routes require organizer authentication
router.use(protect, allowRoles("ORGANIZER"));

// Get organizer profile
router.get("/profile", getOrganizerProfile);

// Update organizer profile
router.put("/profile", updateOrganizerProfile);

// Get events created by the organizer
router.get("/events", getMyEvents);

module.exports = router;