// Defines user profile routes and connects them to userController.

const express = require("express");
const router = express.Router();

const {
  getUserProfile,
  updateUserProfile,
  changePassword,
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");
const validate = require("../middleware/validationMiddleware");
const { updateUserSchema } = require("../validators/userValidator");

// All routes require authentication
router.use(protect);

// Get logged-in user's profile
router.get("/profile", getUserProfile);

// Update user profile
router.put("/profile", validate(updateUserSchema), updateUserProfile);

// Change password
router.put("/change-password", changePassword);

module.exports = router;