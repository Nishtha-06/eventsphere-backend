
const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ticket: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
    },
    certificateId: {
      type: String,
      required: true,
      unique: true,
    },
    certificateUrl: {
      type: String,
      required: true,
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// One certificate per attendee for each event
certificateSchema.index({ event: 1, user: 1 }, { unique: true });

const Certificate = mongoose.model("Certificate", certificateSchema);
module.exports = Certificate;
