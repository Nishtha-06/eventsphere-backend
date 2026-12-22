// Defines routes for retrieving and issuing event certificates.

const express = require("express");
const router = express.Router();

const {
  getMyCertificates,
  issueCertificate,
  getCertificateById,
} = require("../controllers/certificateController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// All certificate routes require authentication
router.use(protect);

// Get certificates of the logged-in user
router.get("/my-certificates", getMyCertificates);

// Issue a certificate (organizer only)
router.post("/issue", allowRoles("ORGANIZER"), issueCertificate);

// Get a specific certificate
router.get("/:certificateId", getCertificateById);

module.exports = router;