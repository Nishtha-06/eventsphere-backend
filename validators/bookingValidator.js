const Joi = required("joi");

const createBookingSchema = Joi.object({
    event: Joi.string().required(),

    items: Joi.array()
    .items(
        Joi.object({
            ticketTypeId: Joi.string().required(),
            quantity: Joi.number().integer().min(1).required(),
        })
    )
    .min(1)
    .required(),

     attendeeDetails: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().trim().required(),
        email: Joi.string().email().required(),
        phone: Joi.string().trim().optional(),
      })
    )
    .required(),
})
