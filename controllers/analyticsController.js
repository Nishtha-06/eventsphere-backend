// Handles retrieving analytics and performance statistics for organizer events.

const Organizer = require("../models/Organizer");
const Event = require("../models/Event");
const { getEventAnalytics } = require("../services/analyticsService");

// Get analytics for a specific event
const getSingleEventAnalytics = async (req, res) => {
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

    const analytics = await getEventAnalytics(event._id);

    res.status(200).json({
      success: true,
      event: {
        id: event._id,
        title: event.title,
      },
      analytics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch event analytics.",
    });
  }
};

// Get analytics for all events created by the organizer
const getOrganizerAnalytics = async (req, res) => {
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
    }).select("_id title status startDate");

    const eventAnalytics = await Promise.all(
      events.map(async (event) => {
        const analytics = await getEventAnalytics(event._id);

        return {
          event: {
            id: event._id,
            title: event.title,
            status: event.status,
            startDate: event.startDate,
          },
          analytics,
        };
      })
    );

    const totals = eventAnalytics.reduce(
      (result, item) => {
        result.totalBookings += item.analytics.totalBookings;
        result.totalTicketsSold += item.analytics.totalTicketsSold;
        result.totalRevenue += item.analytics.totalRevenue;
        result.remainingTickets += item.analytics.remainingTickets;

        return result;
      },
      {
        totalBookings: 0,
        totalTicketsSold: 0,
        totalRevenue: 0,
        remainingTickets: 0,
      }
    );

    res.status(200).json({
      success: true,
      totals,
      events: eventAnalytics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch organizer analytics.",
    });
  }
};

module.exports = {
  getSingleEventAnalytics,
  getOrganizerAnalytics,
};