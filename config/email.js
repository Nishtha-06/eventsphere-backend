//This file configures the email connection that EventSphere will use to send:

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587, // 587 is the default port for SMTP (Simple Mail Transfer Protocol) which is used for sending emails.
  secure: false, // secure: false means that the connection will not use SSL/TLS encryption. This is typically used for development or testing environments. In production, you would want to set this to true and use a secure port (like 465) if your email provider supports it.
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

module.exports = transporter;