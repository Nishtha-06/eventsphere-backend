// Defines routes for retrieving and managing user notifications.

const express = require("express");
const router = express.Router();

const {
  getMyNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

const protect = require("../middleware/authMiddleware");

// All notification routes require authentication
router.use(protect);

// Get logged-in user's notifications
router.get("/", getMyNotifications);

// Mark all notifications as read
router.patch("/read-all", markAllNotificationsAsRead);

// Mark a specific notification as read
router.patch("/:notificationId/read", markNotificationAsRead);

// Delete a notification
router.delete("/:notificationId", deleteNotification);

module.exports = router;