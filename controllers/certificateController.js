// Handles retrieving certificates issued to attendees and generating event certificates.

const Certificate = require("../models/Certificate");
const Ticket = require("../models/Tickets");
const Event = require("../models/Event");
const Organizer = require("../models/Organizer");
const { generateCertificate } = require("../services/certificateService");

// Get certificates of the logged-in user
const getMyCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({
      user: req.user._id,
    })
      .populate("event", "title startDate endDate")
      .populate("ticket", "ticketId attendeeName");

    res.status(200).json({
      success: true,
      count: certificates.length,
      certificates,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch certificates.",
    });
  }
};

// Generate a certificate for an attendee
const issueCertificate = async (req, res) => {
  try {
    const { ticketId } = req.body;

    if (!ticketId) {
      return res.status(400).json({
        success: false,
        message: "Ticket ID is required.",
      });
    }

    const organizer = await Organizer.findOne({
      user: req.user._id,
    });

    if (!organizer) {
      return res.status(404).json({
        success: false,
        message: "Organizer profile not found.",
      });
    }

    const ticket = await Ticket.findOne({ ticketId })
      .populate("event");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    if (!ticket.event || ticket.event.organizer.toString() !== organizer._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to issue this certificate.",
      });
    }

    if (ticket.status !== "USED") {
      return res.status(400).json({
        success: false,
        message: "Certificate can only be issued to attendees who checked in.",
      });
    }

    const existingCertificate = await Certificate.findOne({
      event: ticket.event._id,
      user: ticket.user,
    });

    if (existingCertificate) {
      return res.status(409).json({
        success: false,
        message: "Certificate has already been issued.",
        certificate: existingCertificate,
      });
    }

    const certificate = await generateCertificate(
      ticket.event,
      ticket.user,
      ticket
    );

    res.status(201).json({
      success: true,
      message: "Certificate issued successfully.",
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to issue certificate.",
    });
  }
};

// Download or view a certificate
const getCertificateById = async (req, res) => {
  try {
    const certificate = await Certificate.findOne({
      _id: req.params.certificateId,
      user: req.user._id,
    }).populate("event", "title startDate endDate");

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: "Certificate not found.",
      });
    }

    res.status(200).json({
      success: true,
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch certificate.",
    });
  }
};

module.exports = {
  getMyCertificates,
  issueCertificate,
  getCertificateById,
};