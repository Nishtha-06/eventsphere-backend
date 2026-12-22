// Handles creating, retrieving, updating, and deleting event reviews.

const Review = require("../models/Review");
const Event = require("../models/Event");

// Create a review for a completed event
const createReview = async (req, res) => {
  try {
    const { event: eventId, rating, comment } = req.body;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    if (event.endDate > new Date()) {
      return res.status(400).json({
        success: false,
        message: "You can review an event only after it is completed.",
      });
    }

    const Ticket = require("../models/Tickets");

    const hasTicket = await Ticket.exists({
      event: eventId,
      user: req.user._id,
      status: "USED",
    });

    if (!hasTicket) {
      return res.status(403).json({
        success: false,
        message: "Only attendees who checked in can review this event.",
      });
    }

    const existingReview = await Review.findOne({
      event: eventId,
      user: req.user._id,
    });

    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this event.",
      });
    }

    const review = await Review.create({
      event: eventId,
      user: req.user._id,
      rating,
      comment,
    });

    res.status(201).json({
      success: true,
      message: "Review submitted successfully.",
      review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create review.",
    });
  }
};

// Get all reviews for an event
const getEventReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      event: req.params.eventId,
    })
      .populate("user", "name profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch event reviews.",
    });
  }
};

// Get reviews written by the logged-in user
const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      user: req.user._id,
    })
      .populate("event", "title images startDate")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch your reviews.",
    });
  }
};

// Update a review written by the logged-in user
const updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    if (rating !== undefined) review.rating = rating;
    if (comment !== undefined) review.comment = comment;

    await review.save();

    res.status(200).json({
      success: true,
      message: "Review updated successfully.",
      review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update review.",
    });
  }
};

// Delete a review written by the logged-in user
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    await review.deleteOne();

    res.status(200).json({
      success: true,
      message: "Review deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete review.",
    });
  }
};

module.exports = {
  createReview,
  getEventReviews,
  getMyReviews,
  updateReview,
  deleteReview,
};