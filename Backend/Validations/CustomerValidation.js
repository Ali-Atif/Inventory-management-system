import Joi from "joi";
export const customerValidationSchema = Joi.object({
    name: Joi.string().min(3).max(50).required(),   
    email: Joi.string().email().required(),
    phone: Joi.string().pattern(/^[0-9]{10,15}$/).required(),// 10-15 digits
    address: Joi.string().allow('', null).optional()
})

