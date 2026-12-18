//Razorpay is an Indian payment gateway that allows websites and applications to accept online payments.

//- Connects EventSphere to Razorpay.
// - createOrder() creates a payment order.

//1. EventSphere creates a payment order using Razorpay.
// 2. Razorpay provides a checkout interface.
// 3. The user can choose UPI and pay using GPay or PhonePe.
// 4. Razorpay processes the payment and sends the result back to EventSphere.

//Razorpay as the payment gateway connecting EventSphere with payment methods like GPay and PhonePe.

const Rozarpay = require("razorpay");

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID, //identifies our Razorpay account.
    key_secret: process.env.RAZORPAY_KEY_SECRET, // the private key used for authentication.
})

const createOrder = async(amount, receipt) => {
    const options = {
        amount: amount*100,//converts rupees into paise because Razorpay expects the amount in paise.
        currency: "INR",
        receipt: receipt,
    }

    return await razorpay.orders.create(options);
}

module.exports = { razorpay,createOrder };
