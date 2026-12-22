// Handles user profile, profile updates and password change

const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Get logged-in user's profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//update looged-in user's profile
const updateUserProfile = async(req,res) => {
    try{
        const allowedFields = [
            "name",
            "email",
            "phone",
            "city",
            "state",
            "profileImage",
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if(req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        })

        if(updates.email){
            const existingUser = await User.findOne({
                email: updates.email.toLowerCase(),
                _id: {$ne: req.user._id},
            })

            if(existingUser){
                return res.status(400).json({
                    success: false,
                    message: "Email is already registered.",
                })
            }
        }
        const user = await User.findByIdAndUpdate(
            req.user._id,
            updates,
            { new: true, runValidators: true }
        ).select("-password");

        res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
// Change logged-in user's password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide current and new passwords.",
      });
    }

    const user = await User.findById(req.user._id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password changed successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  changePassword,
};