// This service handles event analytics and generates useful statistics for EventSphere.

const Booking = require("../models/Booking");
const Event = require("../models/Event");

const getEventAnalytics = async (eventId) => {
  try {
    const bookings = await Booking.find({
      event: eventId,
      status: "CONFIRMED",
    });

    const totalBookings = bookings.length;

    const totalTicketsSold = bookings.reduce((total, booking) => {
      return total + booking.items.reduce((sum, item) => sum + item.quantity, 0);
    }, 0);

    const totalRevenue = bookings.reduce((total, booking) => {
      return total + booking.totalAmount;
    }, 0);

    const event = await Event.findById(eventId);

    if (!event) {
      throw new Error("Event not found");
    }

    const totalTickets = event.ticketTypes.reduce((total, ticket) => {
      return total + ticket.quantity;
    }, 0);

    const remainingTickets = totalTickets - totalTicketsSold;

    return {
      totalBookings,
      totalTicketsSold,
      totalRevenue,
      remainingTickets,
    };
  } catch (error) {
    throw new Error(error.message || "Failed to fetch event analytics");
  }
};

module.exports = { getEventAnalytics };