const cron = require("node-cron") //
const Event = require("../models/Event")
const Booking = require("../models/Booking");
const sendEmail = require("../services/emailService");

const eventReminderJob = () => {
    //runs every day at 9:00 AM

    cron.schedule("0 9 * * *" ,async() => { //*** - day,month,weekday
        try{
            const startOfTomorrow = new Date(); //new Date() creates an object containing the current date and time. let suppose 22
            startOfTomorrow.setDate(startOfTomorrow.getDate() + 1); // +1 means tomorrow's date ,suppose 23
            startOfTomorrow.setHours(0,0,0,0);// hours,min,seconds,milisec

            const endOfTomorrow = new Date(startOfTomorrow);
            endOfTomorrow.setDate(endOfTomorrow.getDate() + 1)

            //find all event happening of 23
            const events = await Event.find({
                startDate: {
                $gte: startOfTomorrow, //Greater than or equal to. means At or after 23 December
                $lt: endOfTomorrow, //Less than.means Before 24 December
                },
                status: "PUBLISHED",
            })
            for (const event of events) {
        const bookings = await Booking.find({
          event: event._id,
          status: "CONFIRMED",
        });

        for (const booking of bookings) {
          for (const attendee of booking.attendeeDetails) {
            await sendEmail(
              attendee.email,
              `Reminder: ${event.title} is tomorrow!`,
              `
                <h2>Event Reminder</h2>
                <p>Hello ${attendee.name},</p>
                <p>This is a reminder that <strong>${event.title}</strong> is happening tomorrow.</p>
                <p>Event date: ${event.startDate.toDateString()}</p>
                <p>Venue: ${event.venueName || event.address}</p>
                <p>We look forward to seeing you!</p>
              `
            );
          }
        }
      }
      console.log("Event reminder job completed.");
    }
        catch (error) {
            console.error("Event reminder job failed:", error.message);
        }
    })
}

module.exports = eventReminderJob;