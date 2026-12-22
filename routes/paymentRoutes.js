// Defines routes for creating Razorpay payment orders and verifying payments.

const express = require("express");
const router = express.Router();

const {
  createPaymentOrder,
  verifyPayment,
} = require("../controllers/paymentController");

const protect = require("../middleware/authMiddleware");

// All payment routes require authentication
router.use(protect);

// Create Razorpay payment order
router.post("/create-order", createPaymentOrder);

// Verify Razorpay payment
router.post("/verify", verifyPayment);

module.exports = router;