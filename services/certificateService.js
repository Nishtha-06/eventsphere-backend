//This file handles the certificate generation process for EventSphere attendees.

const PDFDocumet = require("pdfkit")
const Cerificate = require("../models/Certificate");
const crypto = require("crypto");

const generateCertificate = async(event,user,ticket) => {
    try{
        const certificateId = crypto.randomUUID();

        const certificate = await Certificate.create({
        event: event._id,
        user: user._id,
        ticket: ticket._id,
        certificateId,
        certificateUrl: "", // Will be updated after PDF upload.
        });
    }
    catch (error) {
        throw new Error("Failed to generate certificate");
    }
}

module.exports = { generateCertificate };