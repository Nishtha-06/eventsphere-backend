
const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    provider: {
      type: String,
      enum: ["RAZORPAY", "CASH", "OTHER"],
      default: "RAZORPAY",
    },

    providerOrderId: {
      type: String,
      sparse: true,
    },

    providerPaymentId: {
      type: String,
      sparse: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },

    status: {
      type: String,
      enum: [
        "CREATED",
        "PENDING",
        "SUCCESS",
        "FAILED",
        "REFUNDED",
      ],
      default: "CREATED",
    },

    method: {
      type: String,
      default: "",
    },

    failureReason: {
      type: String,
      default: "",
    },

    paidAt: Date,

    refundedAt: Date,
  },
  {
    timestamps: true,
  }
);

const Payment = mongoose.model("Payment", paymentSchema);

module.exports = Payment;
