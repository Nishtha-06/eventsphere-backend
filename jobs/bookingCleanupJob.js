// Automatically marks expired pending bookings as failed every 30 minutes.

const cron = require("node-cron");
const Booking  = require("../models/Booking");

const bookingCleanupJob = () => {
    //runs every 30 minutes
    cron.schedule("*/30 * * * *",async() =>{
        try{
            //find pending bookings created more than 30 minutes ago.
            const expiryTime = new Date(Date.now() - 30*60*1000)

            const result = await Booking.updateMany(
                {
                    status:"PENDING",
                    createdAt: {$lt: expiryTime},
                },
                {
                    $set:{status: "FAILED"}
                }
            )
            console.log(`${result.modifiedCount} expired bookings cleaned up.`);
        }
        catch (error) {
            console.error("Booking cleanup job failed:", error.message);
        }
    })
}

module.exports = bookingCleanupJob;