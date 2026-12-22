// Defines event routes for creating, discovering, updating, and deleting events.

const express = require("express");
const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");
const validate = require("../middleware/validationMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { createEventSchema } = require("../validators/eventValidator");

// Public routes
router.get("/", getAllEvents);
router.get("/:eventId", getEventById);

// Organizer routes
router.post(
  "/",
  protect,
  allowRoles("ORGANIZER"),
  upload.array("images", 5),
  validate(createEventSchema),
  createEvent
);

router.put(
  "/:eventId",
  protect,
  allowRoles("ORGANIZER"),
  upload.array("images", 5),
  updateEvent
);

router.delete(
  "/:eventId",
  protect,
  allowRoles("ORGANIZER"),
  deleteEvent
);

module.exports = router;