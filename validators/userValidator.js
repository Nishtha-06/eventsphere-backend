//This file validates user profile details when a user updates their profile.

const Joi = require("joi");

const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).optional(),

  email: Joi.string().email().lowercase().optional(),

  phone: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .optional(),

  city: Joi.string().trim().optional(),

  state: Joi.string().trim().optional(),

  profileImage: Joi.string().uri().allow("").optional(),
});

module.exports = { updateUserSchema };
