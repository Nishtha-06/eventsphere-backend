// Defines routes for retrieving attendee tickets.

const express = require("express");
const router = express.Router();

const {
  getMyTickets,
  getTicketById,
} = require("../controllers/ticketController");

const protect = require("../middleware/authMiddleware");

// All ticket routes require authentication
router.use(protect);

// Get all tickets of the logged-in user
router.get("/", getMyTickets);

// Get a specific ticket
router.get("/:ticketId", getTicketById);

module.exports = router;