//Allows users to report fake events, scams, misleading information, or inappropriate content. Admins can review and resolve these reports.

const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organizer",
    },
    reason: {
      type: String,
      enum: [
        "FAKE_EVENT",
        "MISLEADING_INFORMATION",
        "SCAM",
        "INAPPROPRIATE_CONTENT",
        "DUPLICATE_EVENT",
        "OTHER",
      ],
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ["PENDING", "UNDER_REVIEW", "RESOLVED", "REJECTED"],
      default: "PENDING",
    },
    adminResponse: {
      type: String,
      default: "",
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reviewedAt: Date,
  },
  { timestamps: true }
);

const Report = mongoose.model("Report", reportSchema);
module.exports = Report;
