// Hamdles user registration, login,logout and fetching the logged in user's profile

const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const User = require("../models/User")
const Organizer = require("../models/Organizer")
const generateToken = require("../utils/generateToken")

//sends JWT token to the client after successful login or registration
const sendTokenResponse = (user, statusCode, res) => {
    const token = generateToken(user._id);

    res.cookie("token",token,{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // lax for development, means when none, it will be sent in all contexts, i.e., in responses to both first-party and cross-origin requests. SameSite=lax is a good balance between security and usability for most applications.
        maxAge: 7 * 24 * 60 * 60 * 1000, //maxAge is set to 7 days in milliseconds, meaning the cookie will expire after 7 days.
    })

    res.status(statusCode).json({
        success: true,
        message: "Authentication successful",
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    })
}

// Register a new user or organizer
const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      phone,
      city,
      state,
      organizationName,
      organizationType,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    const userRole = role || "USER";

    if (!["USER", "ORGANIZER"].includes(userRole)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration role.",
      });
    }

    if (userRole === "ORGANIZER" && !organizationName) {
      return res.status(400).json({
        success: false,
        message: "Organization name is required.",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: userRole,
      phone,
      city,
      state,
    });

    if (userRole === "ORGANIZER") {
      await Organizer.create({
        user: user._id,
        organizationName,
        organizationType: organizationType || "INDIVIDUAL",
        contactEmail: email,
        contactPhone: phone,
        city,
        state,
      });
    }

    sendTokenResponse(user, 201, res);
    } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Registration failed.",
    });
  }
};

// Login an existing user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive.",
      });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Login failed.",
    });
  }
};

// Logout the current user
const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    let organizer = null;

    if (user.role === "ORGANIZER") {
      organizer = await Organizer.findOne({ user: user._id });
    }

    res.status(200).json({
      success: true,
      user,
      organizer,
    });
    } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch user profile.",
    });
  }
};
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
};

