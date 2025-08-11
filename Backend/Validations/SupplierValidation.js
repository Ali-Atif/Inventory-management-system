import joi from "joi" ;
export const supplierValidateSchema= joi.object({
     name: joi.string().min(2).max(50).required(),
  phone: joi.string().allow("").optional(),
  email: joi.string().email().allow("").optional(),
  address: joi.string().allow("").optional(),
})