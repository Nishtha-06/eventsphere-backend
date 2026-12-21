// Handles creating, retrieving, updating, and deleting event announcements.

const Announcement = require("../models/Announcement");
const Event = require("../models/Event");
const Organizer = require("../models/Organizer");

// Create an announcement for an organizer's event
const createAnnouncement = async (req, res) => {
  try {
    const { event: eventId, title, message } = req.body;

    if (!eventId || !title || !message) {
      return res.status(400).json({
        success: false,
        message: "Event, title, and message are required.",
      });
    }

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
      _id: eventId,
      organizer: organizer._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or you do not own this event.",
      });
    }

    const announcement = await Announcement.create({
      event: event._id,
      organizer: organizer._id,
      title,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Announcement created successfully.",
      announcement,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create announcement.",
    });
  }
};

// Get announcements for an event
const getEventAnnouncements = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.eventId,
      status: "PUBLISHED",
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Published event not found.",
      });
    }

    const announcements = await Announcement.find({
      event: event._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalAnnouncements: announcements.length,
      announcements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch announcements.",
    });
  }
};

// Get announcements created by the logged-in organizer
const getMyAnnouncements = async (req, res) => {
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

    const announcements = await Announcement.find({
      organizer: organizer._id,
    })
      .populate("event", "title startDate city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalAnnouncements: announcements.length,
      announcements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch your announcements.",
    });
  }
};

// Update an announcement created by the logged-in organizer
const updateAnnouncement = async (req, res) => {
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

    const announcement = await Announcement.findOne({
      _id: req.params.id,
      organizer: organizer._id,
    });

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found or you do not own it.",
      });
    }

    const { title, message } = req.body;

    if (title !== undefined) announcement.title = title;
    if (message !== undefined) announcement.message = message;

    await announcement.save();

    res.status(200).json({
      success: true,
      message: "Announcement updated successfully.",
      announcement,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update announcement.",
    });
  }
};

// Delete an announcement created by the logged-in organizer
const deleteAnnouncement = async (req, res) => {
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

    const announcement = await Announcement.findOneAndDelete({
      _id: req.params.id,
      organizer: organizer._id,
    });

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found or you do not own it.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Announcement deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete announcement.",
    });
  }
};

module.exports = {
  createAnnouncement,
  getEventAnnouncements,
  getMyAnnouncements,
  updateAnnouncement,
  deleteAnnouncement,
};