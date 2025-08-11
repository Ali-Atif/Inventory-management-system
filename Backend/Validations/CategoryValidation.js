import Joi from "joi";
export const  CategoryValidateSchema= Joi.object({
    name:Joi.string().min(3).max(50).required(),
    description:Joi.string().allow("").optional(),
})