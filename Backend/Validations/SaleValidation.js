import joi from "joi";
export const saleValidateSchema = joi.object({
    customer_id: joi.number().integer().required(),
    staff_id: joi.number().integer().required(),
    sale_date: joi.date().required(),
    total_amount: joi.number().precision(2).required(),
    item: joi.array().items(
        joi.object({
            product_id: joi.number().integer().required(),
            quantity: joi.number().integer().required(),
            sell_price: joi.number().precision(2).required(),
            total_price: joi.number().precision(2).required()
        })
    ).required(),
}).options({ abortEarly: false, allowUnknown: true });
// This schema validates the sale data, including customer_id, staff_id, sale_date, and item details.