//Stores sponsor details for each event, including their logo, sponsorship level, website, and contribution amount.

const mongoose = require("mongoose");

const sponsorSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    logo: {
      type: String,
      default: "",
    },
    website: {
      type: String,
      trim: true,
    },
    sponsorshipLevel: {
      type: String,
      enum: ["TITLE", "PLATINUM", "GOLD", "SILVER", "BRONZE", "OTHER"],
      default: "OTHER",
    },
    contributionAmount: {
      type: Number,
      min: 0,
      default: 0,
    },
  },
  { timestamps: true }
);

const Sponsor = mongoose.model("Sponsor", sponsorSchema);
module.exports = Sponsor;

