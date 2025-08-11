import Joi from 'joi';

export const ProductValidationSchema = Joi.object({
  name: Joi.string().required(),
  sku: Joi.string().required(),
  barcode: Joi.string().required(),
  category_id: Joi.number().required(),
  supplier_id: Joi.number().required(),
  quantity: Joi.number().required(),
  buy_price: Joi.number().required(),
  sell_price: Joi.number().required(),
  expiry_date: Joi.date().optional().allow(null),
 // or .required() if mandatory
  low_stock_threshold: Joi.number().required() // ✅ add this line
});
