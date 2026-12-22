// Defines authentication API routes and connects them to authController.

const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    logoutUser,
    getMe,
} = require("../controllers/authController");

const protect  = require("../middleware/authMiddleware");

// Register a new user, public route
router.post("/register", registerUser);
router.post("/login", loginUser);

// Logout the current user ,protected route
router.post("/logout", protect, logoutUser);
router.get("/me", protect, getMe);

module.exports = router;

