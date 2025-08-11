import joi from 'joi';

export const StaffValidateSchema = joi.object({
  name: joi.string().min(3).required(),
  role: joi.string().required(),
  email: joi.string().email().required(),
  password: joi.string().min(6).required()  // ✅ Add this
});
