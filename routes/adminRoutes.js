// Defines admin routes for dashboard, event approval, and organizer verification.

const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getPendingEvents,
  approveEvent,
  rejectEvent,
  getPendingOrganizers,
  verifyOrganizer,
  rejectOrganizer,
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// All routes require admin authentication
router.use(protect, allowRoles("ADMIN"));

// Admin dashboard statistics
router.get("/dashboard", getDashboardStats);

// Event approval management
router.get("/events/pending", getPendingEvents);
router.patch("/events/:eventId/approve", approveEvent);
router.patch("/events/:eventId/reject", rejectEvent);

// Organizer verification management
router.get("/organizers/pending", getPendingOrganizers);
router.patch("/organizers/:organizerId/verify", verifyOrganizer);
router.patch("/organizers/:organizerId/reject", rejectOrganizer);

module.exports = router;