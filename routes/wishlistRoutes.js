// Defines routes for managing a user's event wishlist.

const express = require("express");
const router = express.Router();

const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} = require("../controllers/wishlistController");

const protect = require("../middleware/authMiddleware");

// All wishlist routes require authentication
router.use(protect);

// Get logged-in user's wishlist
router.get("/", getWishlist);

// Add an event to wishlist
router.post("/:eventId", addToWishlist);

// Remove an event from wishlist
router.delete("/:eventId", removeFromWishlist);

module.exports = router;