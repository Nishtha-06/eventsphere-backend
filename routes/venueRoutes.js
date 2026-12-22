// Defines routes for retrieving and managing event venues.

const express = require("express");
const router = express.Router();

const {
  getAllVenues,
  createVenue,
  updateVenue,
  deleteVenue,
} = require("../controllers/venueController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// Public route
router.get("/", getAllVenues);

// Organizer routes
router.post("/", protect, allowRoles("ORGANIZER"), createVenue);
router.put("/:venueId", protect, allowRoles("ORGANIZER"), updateVenue);
router.delete("/:venueId", protect, allowRoles("ORGANIZER"), deleteVenue);

module.exports = router;