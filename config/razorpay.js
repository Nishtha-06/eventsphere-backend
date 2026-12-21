const Razorpay = require("razorpay");

const razorpay = new Razorpay({ // creates a new Razorpay object with the credentials.
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

module.exports = razorpay;