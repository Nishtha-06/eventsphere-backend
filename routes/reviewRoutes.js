// Defines routes for creating, retrieving, updating, and deleting event reviews.

const express = require("express");
const router = express.Router();

const {
  createReview,
  getEventReviews,
  getMyReviews,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");

const protect = require("../middleware/authMiddleware");

// Public route
router.get("/event/:eventId", getEventReviews);

// Protected routes
router.use(protect);

// Create a review
router.post("/", createReview);

// Get logged-in user's reviews
router.get("/my-reviews", getMyReviews);

// Update a review
router.put("/:reviewId", updateReview);

// Delete a review
router.delete("/:reviewId", deleteReview);

module.exports = router;