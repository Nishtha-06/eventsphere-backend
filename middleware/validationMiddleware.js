//Validates data received from the frontend before sending it to the controller.

//This middleware expects a validation schema. We will create those schemas later inside the validators folder.
const validationMiddleware = (schema) => {
    return (req,res,next) => {
        const { error } = schema.validate(req.body);

        if (error){
            return  res.status(400).json({
                success: false,
                message: error.details[0].message
            })
        }

        next();
    }
}

module.exports = validationMiddleware;