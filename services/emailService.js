const nodemailer = require("nodemailer");

const transport = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD, 
    }
})

const sendEmail = async (to, subject, html) => {
    try{
        await transport.sendMail({
            from: process.env.EMAIL_fROM,
            to,
            subject,
            html, // html is used to send formatted email content instead of plain text. like using <h1> tag for heading

        });
    }
    catch(error){
        throw new Error("Failed to send email");
    }
}

module.exports = sendEmail;