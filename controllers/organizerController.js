// Handles organizer profile retrieval, profile updates, and organizer event listings.

const Organizer = require("../models/Organizer");
const Event = require("../models/Event");

// Get organizer profile
const getOrganizerProfile = async (req, res) => {
  try {
    const organizer = await Organizer.findOne({
      user: req.user._id,
    }).populate("user", "name email phone profileImage");

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    res.status(200).json({
      success: true,
      organizer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch organizer profile.",
    });
  }
};

// Update organizer profile
const updateOrganizerProfile = async (req, res) => {
  try {
    const {
      organizationName,
      description,
      organizationType,
      contactEmail,
      contactPhone,
      website,
      logo,
      address,
      city,
      state,
    } = req.body;

    const organizer = await Organizer.findOne({
      user: req.user._id,
    });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    if (organizationName !== undefined)
      organizer.organizationName = organizationName;

    if (description !== undefined)
      organizer.description = description;

    if (organizationType !== undefined)
      organizer.organizationType = organizationType;

    if (contactEmail !== undefined)
      organizer.contactEmail = contactEmail;

    if (contactPhone !== undefined)
      organizer.contactPhone = contactPhone;

    if (website !== undefined)
      organizer.website = website;

    if (logo !== undefined)
      organizer.logo = logo;

    if (address !== undefined)
      organizer.address = address;

    if (city !== undefined)
      organizer.city = city;

    if (state !== undefined)
      organizer.state = state;

    await organizer.save();

    res.status(200).json({
      success: true,
      message: "Organizer profile updated successfully.",
      organizer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update organizer profile.",
    });
  }
};

// Get events created by the logged-in organizer
const getMyEvents = async (req, res) => {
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

    const events = await Event.find({
      organizer: organizer._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalEvents: events.length,
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch organizer events.",
    });
  }
};


module.exports = {
  getOrganizerProfile,
  updateOrganizerProfile,
  getMyEvents,
};