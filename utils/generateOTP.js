const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
}

// math.random() generates a random number between 0 and 1.
// multiplying it by 900000 gives a range of 0 to 899999.
// Adding 100000 shifts the range to 100000 to 999999, ensuring a 6-digit number.

module.exports = generateOTP