// Handles event creation, retrieval, updating, and deletion.

const Event = require("../models/Event");
const Organizer = require("../models/Organizer");

// Create a new event
const createEvent = async (req, res) => {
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

    if (organizer.verificationStatus !== "VERIFIED") {
      return res.status(403).json({
        success: false,
        message: "Your organizer account must be verified to create events.",
      });
    }

    const {
      title,
      description,
      category,
      venue,
      venueName,
      address,
      city,
      state,
      location,
      startDate,
      endDate,
      registrationDeadline,
      ticketTypes,
      tags,
      ageLimit,
      termsAndConditions,
    } = req.body;

    const event = await Event.create({
      title,
      description,
      category,
      organizer: organizer._id,
      venue,
      venueName,
      address,
      city,
      state,
      location,
      startDate,
      endDate,
      registrationDeadline,
      ticketTypes,
      tags,
      ageLimit,
      termsAndConditions,
      status: "PENDING",
    });

    res.status(201).json({
      success: true,
      message: "Event submitted for admin approval.",
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create event.",
    });
  }
};

// Get all published events
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find({
      status: "PUBLISHED",
      startDate: { $gte: new Date() },
    })
      .populate("category", "name")
      .populate("organizer", "organizationName")
      .sort({ startDate: 1 });

    res.status(200).json({
      success: true,
      totalEvents: events.length,
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch events.",
    });
  }
};

// Get a single event by ID
const getEventById = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      status: "PUBLISHED",
    })
      .populate("category", "name")
      .populate("organizer", "organizationName description logo");

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch event.",
    });
  }
};

// Update an event created by the logged-in organizer
const updateEvent = async (req, res) => {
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

    const event = await Event.findOne({
      _id: req.params.id,
      organizer: organizer._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or you do not have permission to update it.",
      });
    }

    if (["CANCELLED", "COMPLETED"].includes(event.status)) {
      return res.status(400).json({
        success: false,
        message: "This event cannot be updated.",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "venue",
      "venueName",
      "address",
      "city",
      "state",
      "location",
      "startDate",
      "endDate",
      "registrationDeadline",
      "ticketTypes",
      "tags",
      "ageLimit",
      "termsAndConditions",
      "images",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        event[field] = req.body[field];
      }
    });

    // Updated events must be approved again by the admin.
    event.status = "PENDING";
    event.approvedBy = undefined;
    event.approvedAt = undefined;
    event.rejectionReason = "";

    await event.save();

    res.status(200).json({
      success: true,
      message: "Event updated and submitted for approval.",
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update event.",
    });
  }
};

// Delete an event created by the logged-in organizer
const deleteEvent = async (req, res) => {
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

    const event = await Event.findOne({
      _id: req.params.id,
      organizer: organizer._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or you do not have permission to delete it.",
      });
    }

    const hasBookings = await require("../models/Booking").exists({
      event: event._id,
      status: { $in: ["CONFIRMED", "PENDING"] },
    });

    if (hasBookings) {
      return res.status(400).json({
        success: false,
        message: "Events with active bookings cannot be deleted.",
      });
    }

    await event.deleteOne();

    res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete event.",
    });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};