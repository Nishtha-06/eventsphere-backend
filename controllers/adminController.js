// Handles admin dashboard statistics, event approvals, and organizer verification.

const User = require("../models/User");
const Organizer = require("../models/Organizer");
const Event = require("../models/Event");
const Booking = require("../models/Booking");

// Get admin dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalOrganizers,
      totalEvents,
      pendingEvents,
      totalBookings,
    ] = await Promise.all([
      User.countDocuments({ role: "USER" }),
      Organizer.countDocuments(),
      Event.countDocuments(),
      Event.countDocuments({ status: "PENDING" }),
      Booking.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalOrganizers,
        totalEvents,
        pendingEvents,
        totalBookings,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics.",
    });
  }
};

// Get events waiting for admin approval
const getPendingEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: "PENDING" })
      .populate("organizer", "organizationName")
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalEvents: events.length,
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch pending events.",
    });
  }
};

// Approve an event
const approveEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    if (event.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending events can be approved.",
      });
    }

    event.status = "APPROVED";
    event.approvedBy = req.user._id;
    event.approvedAt = new Date();
    event.rejectionReason = "";

    await event.save();

    res.status(200).json({
      success: true,
      message: "Event approved successfully.",
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to approve event.",
    });
  }
};

// Reject an event
const rejectEvent = async (req, res) => {
  try {
    const { rejectionReason } = req.body;

    if (!rejectionReason) {
      return res.status(400).json({
        success: false,
        message: "Rejection reason is required.",
      });
    }

    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    if (event.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending events can be rejected.",
      });
    }

    event.status = "REJECTED";
    event.rejectionReason = rejectionReason;
    event.approvedBy = req.user._id;
    event.approvedAt = new Date();

    await event.save();

    res.status(200).json({
      success: true,
      message: "Event rejected successfully.",
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to reject event.",
    });
  }
};

// Get organizers waiting for verification
const getPendingOrganizers = async (req, res) => {
  try {
    const organizers = await Organizer.find({
      verificationStatus: "PENDING",
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalOrganizers: organizers.length,
      organizers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch pending organizers.",
    });
  }
};

// Verify an organizer
const verifyOrganizer = async (req, res) => {
  try {
    const organizer = await Organizer.findById(req.params.id);

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer not found.",
      });
    }

    organizer.verificationStatus = "VERIFIED";
    organizer.rejectionReason = "";

    await organizer.save();

    res.status(200).json({
      success: true,
      message: "Organizer verified successfully.",
      organizer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to verify organizer.",
    });
  }
};

// Reject an organizer
const rejectOrganizer = async (req, res) => {
  try {
    const { rejectionReason } = req.body;

    if (!rejectionReason) {
      return res.status(400).json({
        success: false,
        message: "Rejection reason is required.",
      });
    }

    const organizer = await Organizer.findById(req.params.id);

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer not found.",
      });
    }

    organizer.verificationStatus = "REJECTED";
    organizer.rejectionReason = rejectionReason;

    await organizer.save();

    res.status(200).json({
      success: true,
      message: "Organizer rejected successfully.",
      organizer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to reject organizer.",
    });
  }
};

module.exports = {
  getDashboardStats,
  getPendingEvents,
  approveEvent,
  rejectEvent,
  getPendingOrganizers,
  verifyOrganizer,
  rejectOrganizer,
};