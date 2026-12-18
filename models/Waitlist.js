//When an event's tickets are sold out, users can join a waitlist and get notified when tickets become available.
const mongoose = require("mongoose");

const waitlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    ticketTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    position: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ["WAITING", "NOTIFIED", "BOOKED", "CANCELLED", "EXPIRED"],
      default: "WAITING",
    },
    notifiedAt: Date,
    expiresAt: Date,
  },
  { timestamps: true }
);

// Prevent duplicate active waitlist entries for the same user and ticket type
waitlistSchema.index(
  { user: 1, event: 1, ticketTypeId: 1 },
  { unique: true }
);

const Waitlist = mongoose.model("Waitlist", waitlistSchema);
module.exports = Waitlist;
