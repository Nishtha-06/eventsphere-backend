// Handles adding, retrieving, and removing events from a user's wishlist.

const Wishlist = require("../models/Wishlist");
const Event = require("../models/Event");

// Get the logged-in user's wishlist
const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({
      user: req.user._id,
    }).populate({
      path: "events",
      match: { status: "PUBLISHED" },
      populate: [
        { path: "category", select: "name" },
        { path: "organizer", select: "organizationName" },
      ],
    });

    res.status(200).json({
      success: true,
      events: wishlist ? wishlist.events : [],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch wishlist.",
    });
  }
};

// Add an event to the wishlist
const addToWishlist = async (req, res) => {
  try {
    const { eventId } = req.body;

    const event = await Event.findOne({
      _id: eventId,
      status: "PUBLISHED",
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Published event not found.",
      });
    }

    let wishlist = await Wishlist.findOne({
      user: req.user._id,
    });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user._id,
        events: [eventId],
      });
    } else {
      if (wishlist.events.some((id) => id.toString() === eventId)) {
        return res.status(409).json({
          success: false,
          message: "Event is already in your wishlist.",
        });
      }

      wishlist.events.push(eventId);
      await wishlist.save();
    }

    res.status(200).json({
      success: true,
      message: "Event added to wishlist.",
      wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add event to wishlist.",
    });
  }
};

// Remove an event from the wishlist
const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({
      user: req.user._id,
    });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: "Wishlist not found.",
      });
    }

    wishlist.events = wishlist.events.filter(
      (id) => id.toString() !== req.params.eventId
    );

    await wishlist.save();

    res.status(200).json({
      success: true,
      message: "Event removed from wishlist.",
      wishlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to remove event from wishlist.",
    });
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
};