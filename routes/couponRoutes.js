// Defines routes for creating, validating, retrieving, and deleting event coupons.

const express = require("express");
const router = express.Router();

const {
  createCoupon,
  getMyCoupons,
  validateCoupon,
  deleteCoupon,
} = require("../controllers/couponController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// Validate a coupon during booking
router.post("/validate", protect, validateCoupon);

// Organizer routes
router.use(protect, allowRoles("ORGANIZER"));

router.post("/", createCoupon);
router.get("/my-coupons", getMyCoupons);
router.delete("/:couponId", deleteCoupon);

module.exports = router;