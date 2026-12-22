// Handles checking in attendees by validating and updating their event tickets.

const Ticket = require("../models/Tickets");
const Organizer = require("../models/Organizer");
const Event = require("../models/Event");
const CheckIn = require("../models/CheckIn");

// Check in an attendee using their ticket ID
const checkInAttendee = async (req, res) => {
  try {
    const { ticketId, eventId } = req.body;

    if (!ticketId || !eventId) {
      return res.status(400).json({
        success: false,
        message: "Ticket ID and event ID are required.",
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
      return res.status(403).json({
        success: false,
        message: "You do not have permission to check in attendees for this event.",
      });
    }

    const ticket = await Ticket.findOne({
      ticketId,
      event: eventId,
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Invalid ticket for this event.",
      });
    }

    if (ticket.status === "USED") {
      return res.status(400).json({
        success: false,
        message: "This ticket has already been used.",
      });
    }

    if (ticket.status !== "VALID") {
      return res.status(400).json({
        success: false,
        message: "This ticket is not valid for check-in.",
      });
    }

    ticket.status = "USED";
    ticket.checkedInAt = new Date();
    ticket.checkedInBy = req.user._id;

    await ticket.save();

    const checkIn = await CheckIn.create({
      ticket: ticket._id,
      event: event._id,
      user: ticket.user,
      checkedInBy: req.user._id,
      checkedInAt: ticket.checkedInAt,
    });

    res.status(200).json({
      success: true,
      message: "Attendee checked in successfully.",
      checkIn,
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to check in attendee.",
    });
  }
};

// Get check-in records for an organizer's event
const getEventCheckIns = async (req, res) => {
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
      _id: req.params.eventId,
      organizer: organizer._id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or you do not own this event.",
      });
    }

    const checkIns = await CheckIn.find({
      event: event._id,
    })
      .populate("user", "name email")
      .populate("ticket", "ticketId attendeeName")
      .sort({ checkedInAt: -1 });

    res.status(200).json({
      success: true,
      totalCheckIns: checkIns.length,
      checkIns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch event check-ins.",
    });
  }
};

module.exports = {
  checkInAttendee,
  getEventCheckIns,
};