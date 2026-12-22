// Handles retrieving tickets belonging to the logged-in user.

const Ticket = require("../models/Tickets");

// Get all tickets of the logged-in user
const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({
      user: req.user._id,
    })
      .populate("event", "title images startDate endDate venueName city state")
      .populate("booking", "bookingId status")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalTickets: tickets.length,
      tickets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tickets.",
    });
  }
};

// Get a specific ticket
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findOne({
      _id: req.params.id,
      user: req.user._id,
    })
      .populate("event", "title images startDate endDate venueName city state")
      .populate("booking", "bookingId status");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    res.status(200).json({
      success: true,
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch ticket.",
    });
  }
};

module.exports = {
  getMyTickets,
  getTicketById,
};