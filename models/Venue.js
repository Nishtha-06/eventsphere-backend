
const mongoose = require("mongoose");

const venueSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    postalCode: {
      type: String,
      trim: true,
    },

    //We use "Point" because MongoDB supports GeoJSON formats for storing map location
    location: {
      type: {
        type: String,
        enum: ["Point"], //It tells MongoDB that this location represents a single geographical point.
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: undefined,
      },
    },

    capacity: {
      type: Number,
      min: 1,
    },

    facilities: [
      {
        type: String,
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

//2dsphere is a special MongoDB index used for geographical locations on the Earth.
venueSchema.index({ location: "2dsphere" });

const Venue = mongoose.model("Venue", venueSchema);

module.exports = Venue;
