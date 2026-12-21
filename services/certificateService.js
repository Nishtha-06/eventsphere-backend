//This file handles the certificate generation process for EventSphere attendees.

const PDFDocumet = require("pdfkit")
const Cerificate = require("../models/Certificate");
const generateCertificateId = require("../utils/generateCertificateId");

const generateCertificate = async(event,user,ticket) => {
    try{
         const certificateId = generateCertificateId();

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