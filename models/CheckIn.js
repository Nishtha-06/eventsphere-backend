//Records when an attendee enters an event. It stores the ticket, attendee, staff member who verified it, and check-in method.
const mongoose = require("mongoose");

const checkInSchema = new mongoose.Schema(
  {
    ticket: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
      unique: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    attendee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    checkedInBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    checkedInAt: {
      type: Date,
      default: Date.now,
    },
    checkInMethod: {
      type: String,
      enum: ["QR_SCAN", "MANUAL"],
      default: "QR_SCAN",
    },
  },
  { timestamps: true }
);

const CheckIn = mongoose.model("CheckIn", checkInSchema);
module.exports = CheckIn;
