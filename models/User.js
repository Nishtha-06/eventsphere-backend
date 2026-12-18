const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trime:true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            },

        password: {
            type: String,
            required: true,
            minlength: 8,
            select: false,
        },
        role: {
            type: String,
            enum: ["USER", "ORGANIZER", "ADMIN"],
            default: "USER",
        },

        phone: {
            type: String,
            trim: true,
        },

        profileImage: {
            type: String,
            default: "",
        },
        city: {
            type: String,
            trim: true,
        },

        state: {
            type: String,
            trim: true,
        },

        isEmailVerified: {
            type: Boolean,
            default: false,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
)

const User = mongoose.model("User",userSchema)

module.exports = User