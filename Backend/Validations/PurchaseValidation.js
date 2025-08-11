import joi from "joi";
export const PurchaseValidateSchema = joi.object({
    staff_id: joi.number().integer().required(),
    supplier_id: joi.number().integer().required(),
    purchase_date: joi.date().required(),
    total_amount: joi.number().precision(2).required(),
    item:joi.array().items(
        joi.object({
            product_id: joi.number().integer().required(),
            quantity: joi.number().integer().required(),
            cost_price: joi.number().precision(2).required(),
            total_price: joi.number().precision(2).required()
        })
    ).required(),
}).options({ abortEarly: false, allowUnknown: true });
// This schema validates the purchase data, including staff_id, supplier_id, purchase_date, and item details.   