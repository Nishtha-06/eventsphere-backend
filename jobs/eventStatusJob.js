//Automatically marks published events as completed after their end date

const cron = require("node-cron")
const Event = require("../models/Event");

const eventStatusJob = () => {
    //runs every day at midnight.
    cron.schedule("0 0 * * *",async () => {
        try{
            const currentDate = new Date ();
            const result = await Event.updateMany(
                {
                    status: "PUBLISHED",
                    endDate: { $lt: currentDate },
                },
                {
                    $set: { status: "COMPLETED" },
                }
            )
            console.log(`${result.modifiedCount} events marked as completed.`);

        }
        catch (error) {
            console.error("Event status job failed:", error.message);
        }
    })
}

module.exports = eventStatusJob;