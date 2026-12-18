//This file validates event details before they are saved to MongoDB.

const Joi = require('joi');

const createEventSchema = Joi.object({
    title: Joi.string().trim().trim(3).max(100).required(),
    description: Joi.string().min(20).required(),
    category: Joi.string().required(),
    venue: Joi.string().optional(),
    venueName: Joi.string().trim().optional(),
    address: Joi.string().trim().required(),
    city: Joi.string().trim().required(),
    state: Joi.string().trim().required(),

    startDate: Joi.date().required(),

    endDate: Joi.date().greater(Joi.ref("startDate")).required(),

    registrationDeadline: Joi.date().optional(),

    tags: Joi.array().items(Joi.string()).optional(),

    ageLimit: Joi.number().min(0).optional(),

    termsAndConditions: Joi.string().allow("").optional(),
})

module.exports = { createEventSchema };