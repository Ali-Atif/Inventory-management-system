import Sale from "../Models/sale.js";
import SaleItem from "../Models/SaleItem.js";
import { saleValidateSchema } from "../Validations/SaleValidation.js";
import sequelize from "../db/sequelize.js";
import Product from "../Models/Product.js";
import Staff from "../Models/Staff.js";
import Customer from "../Models/customer.js";

// Create a new sale
export const CreateSale = async (req, res) => {
    try{
     const {error, value} = saleValidateSchema.validate(req.body);
     if (error) return res.status(400).json({ message: "Validation error", error: error.details.map(err => err.message) });
     const { customer_id, staff_id, sale_date, total_amount, item } = value;
     const newSale = await sequelize.transaction(async (t) => {
        const saleRecord = await Sale.create({
            customer_id,
            staff_id,
            sale_date,
            total_amount
        }, 
        { transaction: t });
        const itemsToInsert = item.map((i) => ({
            sale_id: saleRecord.id, // foreign key for sale
            product_id: i.product_id,
            quantity: i.quantity,
            sell_price: i.sell_price,
            total_price: i.total_price
        }));
        await SaleItem.bulkCreate(itemsToInsert, { transaction: t });
        for (const i of itemsToInsert) {
            const product = await Product.findByPk(i.product_id,{ transaction: t });
            if (!product) throw new Error(`Product with ID ${i.product_id} not found`);
             if(product.quantity < i.quantity) {
                throw new Error(`Insufficient stock for product ID ${i.product_id}`);
             }
                  await product.decrement("quantity", { by: i.quantity, transaction: t });
        }
        return saleRecord;
     });
        res.status(201).json({ message: "Sale created successfully", data: newSale });
    }catch(err) {
        console.error("Error creating sale:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}


// Get all sales with pagination


export const getAllSales = async (req, res) => {
  try {
    let { page = 1, limit = 35} = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;

    const { count, rows } = await Sale.findAndCountAll({
      offset,
      limit,
      order: [["sale_date",]], // optional: latest first
      include: [
        {
          model: Customer,
          attributes: ["id", "name"],
        },
        {
          model: Staff,
          attributes: ["id", "name"],
        },
        {
          model: SaleItem,
          attributes: ["id", "quantity", "sell_price", "total_price"],
          include: [
            {
              model: Product,
              as:"product",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    });

    res.status(200).json({
      message: "Sales fetched successfully",
      totalItem: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: rows,
    });
  } catch (err) {
    console.error("Failed to get sales:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/// Get sale by ID
export const getSaleById = async (req, res) => {
    const { id } = req.params;
    try {
        const saleRecord = await Sale.findByPk(id,{
          order: [["sale_date",]], // optional: latest first
      include: [
        {
          model: Customer,
          attributes: ["id", "name"],
        },
        {
          model: Staff,
          attributes: ["id", "name"],
        },
        {
          model: SaleItem,
          attributes: ["id", "quantity", "sell_price", "total_price"],
          include: [
            {
              model: Product,
              as:"product",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    }); 
        if (!saleRecord) return res.status(404).json({ message: "Sale not found" });
        res.status(200).json({ message: "Sale fetched successfully", data: saleRecord });
    } catch (err) {
        console.error("Error fetching sale:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}
//updsate the sale 

export const updateSale = async (req, res) => {
  const { error, value } = saleValidateSchema.validate(req.body);
  if (error) {
    return res.status(400).json({message: "Validation error",
      error: error.details.map((err) => err.message),
    });
  }

  const { id } = req.params;

  try {
      const { customer_id, staff_id, sale_date, total_amount, item } = value;
    const updated = await sequelize.transaction(async (t) => {
      const sale = await Sale.findByPk(id, { transaction: t });
      if (!sale)  return res.status(404).json({ message: "Sale not found" });
      

      const oldItems = await SaleItem.findAll({ where: { sale_id: id }, transaction: t });
      for (const oldItem of oldItems) {
        const product = await Product.findByPk(oldItem.product_id, { transaction: t });
        if (product) {
          await product.increment("quantity", { by: oldItem.quantity, transaction: t });
        }
      }
      // First delete old items
      await SaleItem.destroy({ where: { sale_id: id }, transaction: t });
      
      // Update sale basic info
      await sale.update(
        { customer_id,
             staff_id, 
             sale_date,
              total_amount },
        { transaction: t }
      );
      // Then insert new sale items
      const itemsToInsert = item.map((i) => ({
        sale_id: id,
        product_id: i.product_id,
        quantity: i.quantity,
        sell_price: i.sell_price,
        total_price: i.total_price,
      }));

      await SaleItem.bulkCreate(itemsToInsert, { transaction: t });
      for ( const i of itemsToInsert) {
        const product = await Product.findByPk(i.product_id, { transaction: t });
        if (!product) throw new Error(`Product with ID ${i.product_id} not found`);
        if (product.quantity < i.quantity)throw new Error(`Insufficient stock for product ID ${i.product_id}`);
        await product.decrement("quantity", { by: i.quantity, transaction: t });
      }

      return sale;
    });

    res.status(200).json({
      message: "Sale updated successfully",
      data: updated,
    });
  } catch (err) {
    console.error("Error updating sale:", err);
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};


//DELETE SALE BY ID
export const deleteSale = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await sequelize.transaction(async (t) => {
            const sale = await Sale.findByPk(id, { transaction: t });
            if (!sale)return res.status(404).json({ message: "Sale not found" });

            const items = await SaleItem.findAll({ where: { sale_id: id }, transaction: t });
            for (const item of items) {
                const product = await Product.findByPk(item.product_id, { transaction: t });
                if (product) {
                    await product.increment('quantity', { by: item.quantity, transaction: t });
                }
            }
          
            await SaleItem.destroy({ where: { sale_id: id }, transaction: t });
            await Sale.destroy({ where: { id }, transaction: t });
            return sale;
        });
        res.status(200).json({ message: "Sale deleted successfully", data: deleted });
    } catch (err) {
        console.error("Error deleting sale:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}