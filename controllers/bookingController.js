// Handles creating bookings, retrieving booking details, and cancelling pending bookings.

const crypto = require("crypto");

const Booking = require("../models/Booking");
const Event = require("../models/Event");

// Create a new booking
const createBooking = async (req, res) => {
  try {
    const { event: eventId, items, attendeeDetails } = req.body;

    const event = await Event.findOne({
      _id: eventId,
      status: "PUBLISHED",
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Published event not found.",
      });
    }

    const now = new Date();

    if (
      event.startDate <= now ||
      (event.registrationDeadline && event.registrationDeadline < now)
    ) {
      return res.status(400).json({
        success: false,
        message: "Registration for this event is closed.",
      });
    }

    let subtotal = 0;
    let totalTickets = 0;
    const bookingItems = [];

    for (const item of items) {
      const ticketType = event.ticketTypes.id(item.ticketTypeId);

      if (!ticketType) {
        return res.status(404).json({
          success: false,
          message: "Ticket type not found.",
        });
      }

      if (
        (ticketType.saleStartsAt && ticketType.saleStartsAt > now) ||
        (ticketType.saleEndsAt && ticketType.saleEndsAt < now)
      ) {
        return res.status(400).json({
          success: false,
          message: `Ticket sales are not available for ${ticketType.name}.`,
        });
      }

      const availableTickets = ticketType.quantity - ticketType.sold;

      if (item.quantity > availableTickets) {
        return res.status(400).json({
          success: false,
          message: `Only ${availableTickets} tickets are available for ${ticketType.name}.`,
        });
      }

      subtotal += ticketType.price * item.quantity;
      totalTickets += item.quantity;

      bookingItems.push({
        ticketTypeId: ticketType._id,
        ticketName: ticketType.name,
        quantity: item.quantity,
        unitPrice: ticketType.price,
      });
    }

    if (attendeeDetails.length !== totalTickets) {
      return res.status(400).json({
        success: false,
        message: "Provide attendee details for every ticket.",
      });
    }

    const booking = await Booking.create({
      bookingId: `BK-${crypto.randomUUID()}`,
      user: req.user._id,
      event: event._id,
      items: bookingItems,
      attendeeDetails,
      subtotal,
      discount: 0,
      totalAmount: subtotal,
      status: "PENDING",
    });

    res.status(201).json({
      success: true,
      message: "Booking created. Complete payment to confirm it.",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create booking.",
    });
  }
};

// Get bookings of the logged-in user
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    })
      .populate("event", "title images startDate endDate city venueName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch your bookings.",
    });
  }
};

// Get a single booking
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("event", "title images startDate endDate city venueName");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch booking.",
    });
  }
};

// Cancel a pending booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (booking.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending bookings can be cancelled here.",
      });
    }

    booking.status = "CANCELLED";
    booking.cancellationReason = req.body.reason || "";
    booking.cancelledAt = new Date();

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully.",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to cancel booking.",
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
};