// Handles retrieving, creating, updating, and deleting event venues.

const Venue = require("../models/Venue");
const Organizer = require("../models/Organizer");

// Get all active venues
const getAllVenues = async (req, res) => {
  try {
    const venues = await Venue.find({ isActive: true }).sort({
      name: 1,
    });

    res.status(200).json({
      success: true,
      totalVenues: venues.length,
      venues,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch venues.",
    });
  }
};

// Create a new venue
const createVenue = async (req, res) => {
  try {
    const organizer = await Organizer.findOne({ user: req.user._id });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    const {
      name,
      description,
      address,
      city,
      state,
      capacity,
      location,
      images,
    } = req.body;

    if (!name || !address || !city || !state) {
      return res.status(400).json({
        success: false,
        message: "Name, address, city, and state are required.",
      });
    }

    const venue = await Venue.create({
      name,
      description,
      address,
      city,
      state,
      capacity,
      location,
      images,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Venue created successfully.",
      venue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create venue.",
    });
  }
};

// Update a venue created by the logged-in organizer
const updateVenue = async (req, res) => {
  try {
    const organizer = await Organizer.findOne({ user: req.user._id });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    const venue = await Venue.findOne({
      _id: req.params.id,
      createdBy: req.user._id,
    });

    if (!venue) {
      return res.status(404).json({
        success: false,
        message: "Venue not found or you do not have permission to update it.",
      });
    }

    const allowedFields = [
      "name",
      "description",
      "address",
      "city",
      "state",
      "capacity",
      "location",
      "images",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        venue[field] = req.body[field];
      }
    });

    await venue.save();

    res.status(200).json({
      success: true,
      message: "Venue updated successfully.",
      venue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update venue.",
    });
  }
};

// Delete a venue created by the logged-in organizer
const deleteVenue = async (req, res) => {
  try {
    const organizer = await Organizer.findOne({ user: req.user._id });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    const venue = await Venue.findOne({
      _id: req.params.id,
      createdBy: req.user._id,
    });

    if (!venue) {
      return res.status(404).json({
        success: false,
        message: "Venue not found or you do not have permission to delete it.",
      });
    }

    await venue.deleteOne();

    res.status(200).json({
      success: true,
      message: "Venue deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete venue.",
    });
  }
};

module.exports = {
  getAllVenues,
  createVenue,
  updateVenue,
  deleteVenue,
};