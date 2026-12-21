// Handles AI-powered event recommendations and chatbot responses.

const { generateAIResponse } = require("../services/aiService");
const { getRecommendedEvents } = require("../services/recommendationService");

// Get AI-powered event recommendations
const getAIRecommendations = async (req, res) => {
  try {
    const events = await getRecommendedEvents(req.user);

    if (!events.length) {
      return res.status(200).json({
        success: true,
        message: "No recommended events found.",
        events: [],
      });
    }

    const eventDetails = events.map((event) => ({
      id: event._id,
      title: event.title,
      description: event.description,
      category: event.category?.name,
      city: event.city,
      state: event.state,
      startDate: event.startDate,
    }));

    const prompt = `
      You are an event recommendation assistant for EventSphere, an event
      management platform in India.

      User details:
      City: ${req.user.city || "Not specified"}
      State: ${req.user.state || "Not specified"}

      Available events:
      ${JSON.stringify(eventDetails)}

      Recommend the most relevant events from the available list.
      Explain briefly why each event may interest the user.
      Do not invent events or event details.
    `;

    const aiResponse = await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      recommendations: aiResponse,
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate AI recommendations.",
    });
  }
};

// Get a response from the EventSphere AI chatbot
const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message.",
      });
    }

    const prompt = `
      You are EventSphere AI, a helpful assistant for an Indian event
      discovery and management platform.

      Help users with event discovery, bookings, tickets, and platform
      features. Keep responses clear and concise.

      User's city: ${req.user.city || "Not specified"}
      User's state: ${req.user.state || "Not specified"}

      User message: ${message}
    `;

    const response = await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "AI assistant failed to respond.",
    });
  }
};

module.exports = {
  getAIRecommendations,
  chatWithAI,
};