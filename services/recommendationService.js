const Event = require("../models/Event");

//simple recommendation system using the user's preferred city and category.
const getRecommendedEvents = async (user) => {
    try{
        const query = {
            status: "PUBLISHED",
            startDate: { $gte: new Date() }, //Fetches only published events.new Date() ensures that only events that have not yet started are fetched.
        }
        // Filter events by user's preferred city.
        if (user.city) {
            query.city = new RegExp(`^${user.city}$`, "i");
        }

        const event = await Event.find(query)
        .populate("category")
        .populate("organizer", "name")
        .sort({ isFeatured: -1, startDate: 1 })
        .limit(10);

        return events;
    }
    catch(error){
        throw new Error("Failed to fetch recommended events");
    }   
}

module.exports = { getRecommendedEvents };