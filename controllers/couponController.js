// Handles creating, retrieving, validating, and deleting discount coupons.

const Coupon = require("../models/Coupon");
const Event = require("../models/Event");
const Organizer = require("../models/Organizer");

// Create a coupon by the logged-in organizer
const createCoupon = async (req, res) => {
  try {
    const organizer = await Organizer.findOne({
      user: req.user._id,
    });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    const {
      code,
      description,
      discountType,
      discountValue,
      maxDiscount,
      minOrderAmount,
      usageLimit,
      expiresAt,
      event,
    } = req.body;

    if (!code || !discountType || discountValue === undefined) {
      return res.status(400).json({
        success: false,
        message: "Coupon code and discount details are required.",
      });
    }

    if (!["PERCENTAGE", "FIXED"].includes(discountType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid discount type.",
      });
    }

    if (
      discountValue <= 0 ||
      (discountType === "PERCENTAGE" && discountValue > 100)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid discount value.",
      });
    }

    if (event) {
      const organizerEvent = await Event.findOne({
        _id: event,
        organizer: organizer._id,
      });

      if (!organizerEvent) {
        return res.status(403).json({
          success: false,
          message: "You can only create coupons for your own events.",
        });
      }
    }

    const existingCoupon = await Coupon.findOne({
      code: code.trim().toUpperCase(),
    });

    if (existingCoupon) {
      return res.status(409).json({
        success: false,
        message: "Coupon code already exists.",
      });
    }

    const coupon = await Coupon.create({
      code: code.trim().toUpperCase(),
      description,
      discountType,
      discountValue,
      maxDiscount,
      minOrderAmount,
      usageLimit,
      expiresAt,
      event: event || undefined,
      organizer: organizer._id,
    });

    res.status(201).json({
      success: true,
      message: "Coupon created successfully.",
      coupon,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create coupon.",
    });
  }
};

// Get coupons created by the logged-in organizer
const getMyCoupons = async (req, res) => {
  try {
    const organizer = await Organizer.findOne({
      user: req.user._id,
    });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    const coupons = await Coupon.find({
      organizer: organizer._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalCoupons: coupons.length,
      coupons,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch coupons.",
    });
  }
};

// Validate a coupon before booking
const validateCoupon = async (req, res) => {
  try {
    const { code, eventId, orderAmount } = req.body;

    if (!code || !eventId || orderAmount === undefined) {
      return res.status(400).json({
        success: false,
        message: "Coupon code, event ID, and order amount are required.",
      });
    }

    if (!Number.isFinite(Number(orderAmount)) || Number(orderAmount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order amount.",
      });
    }

    const coupon = await Coupon.findOne({
      code: code.trim().toUpperCase(),
      isActive: true,
    });

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: "Invalid or inactive coupon.",
      });
    }

    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Coupon has expired.",
      });
    }

    if (
      coupon.usageLimit &&
      coupon.usedCount >= coupon.usageLimit
    ) {
      return res.status(400).json({
        success: false,
        message: "Coupon usage limit reached.",
      });
    }

    if (
      coupon.event &&
      coupon.event.toString() !== eventId
    ) {
      return res.status(400).json({
        success: false,
        message: "This coupon is not valid for this event.",
      });
    }

    if (Number(orderAmount) < (coupon.minOrderAmount || 0)) {
      return res.status(400).json({
        success: false,
        message: "Minimum order amount not reached.",
      });
    }

    let discount = 0;

    if (coupon.discountType === "PERCENTAGE") {
      discount = (Number(orderAmount) * coupon.discountValue) / 100;
    } else {
      discount = coupon.discountValue;
    }

    if (coupon.maxDiscount) {
      discount = Math.min(discount, coupon.maxDiscount);
    }

    discount = Math.min(discount, Number(orderAmount));
    discount = Math.round(discount * 100) / 100;

    res.status(200).json({
      success: true,
      message: "Coupon applied successfully.",
      couponCode: coupon.code,
      discount,
      finalAmount: Number(orderAmount) - discount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to validate coupon.",
    });
  }
};

// Delete a coupon created by the logged-in organizer
const deleteCoupon = async (req, res) => {
  try {
    const organizer = await Organizer.findOne({
      user: req.user._id,
    });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    const coupon = await Coupon.findOneAndDelete({
      _id: req.params.id,
      organizer: organizer._id,
    });

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: "Coupon not found or you do not have permission to delete it.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Coupon deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete coupon.",
    });
  }
};

module.exports = {
  createCoupon,
  getMyCoupons,
  validateCoupon,
  deleteCoupon,
};