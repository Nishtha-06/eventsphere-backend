//Stores speaker details for events, such as their name, designation, organization, biography, and profile image.
const mongoose = require("mongoose");

const speakerSchema = new mongoose.Schema(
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
    designation: {
      type: String,
      trim: true,
    },
    organization: {
      type: String,
      trim: true,
    },
    bio: {
      type: String,
      default: "",
    },
    profileImage: {
      type: String,
      default: "",
    },
    socialLinks: {
      linkedin: String,
      website: String,
    },
  },
  { timestamps: true }
);

const Speaker = mongoose.model("Speaker", speakerSchema);
module.exports = Speaker;
