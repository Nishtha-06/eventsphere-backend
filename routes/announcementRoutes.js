// Defines routes for creating, retrieving, updating, and deleting event announcements.

const express = require("express");
const router = express.Router();

const {
  createAnnouncement,
  getEventAnnouncements,
  getMyAnnouncements,
  updateAnnouncement,
  deleteAnnouncement,
} = require("../controllers/announcementController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// Public route
router.get("/event/:eventId", getEventAnnouncements);

// Organizer routes
router.use(protect, allowRoles("ORGANIZER"));

// Create an announcement
router.post("/", createAnnouncement);

// Get organizer's announcements
router.get("/my-announcements", getMyAnnouncements);

// Update an announcement
router.put("/:announcementId", updateAnnouncement);

// Delete an announcement
router.delete("/:announcementId", deleteAnnouncement);

module.exports = router;