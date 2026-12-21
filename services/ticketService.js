const Ticket = require("../models/ticketModel");
const generateTicketID = require("../utils/generateTicketId");
const generateQRCode = require("../utils/generateQRCode");

const generateTicket = async(booking, event, user, attendees) => {
    const tickets = [];

    for (const attendee of attendees){
        const ticketId = generateTicketID()

        const qrCode = generateQRCode(ticketId);

        const ticket = await Ticket.create({
            ticketId,
            booking: booking._id,
            event: event._id,
            user: user._id,
            ticketTypeName: attendee.ticketTypeName,
            attendeeName: attendee.name,
            attendeeEmail: attendee.email,
            qrCode,
        })

        tickets.push(ticket);
    }
    return tickets;
}

module.exports = { generateTicket }


