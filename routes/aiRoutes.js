// Defines routes for AI-powered event recommendations and chatbot responses.

const express = require("express");
const router = express.Router();

const {
  getAIRecommendations,
  chatWithAI,
} = require("../controllers/aiController");

const protect = require("../middleware/authMiddleware");

// All AI routes require authentication
router.use(protect);

// Get AI-powered event recommendations
router.get("/recommendations", getAIRecommendations);

// Chat with EventSphere AI assistant
router.post("/chat", chatWithAI);

module.exports = router;