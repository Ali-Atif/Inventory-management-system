// import Purchase from "../Models/Purchase.js";
// import {PurchaseValidateSchema} from "../Validations/PurchaseValidation.js";
// import PurchaseItem from "../Models/PurchaseItem.js";
// import sequelize from "../db/sequelize.js";
// import Product from "../Models/Product.js";
// import supplier from "../Models/supplier.js";

// // Create a new purchase
// // Purchase aur PurchaseItem models, validation schema, aur sequelize instance import kar rahe hain
// // Purchase banane ka controller function
// export const CreatePurchase = async (req, res) => {
//     try {
//         const { error, value } = PurchaseValidateSchema.validate(req.body);
//         if (error) {
//             return res.status(400).json({
//                 message: "Validation error",
//                 error: error.details.map(err => err.message) // Har error ka sirf message return karo
//             });
//         }

//         // Step 2: Agar validation pass ho gaya, toh required fields destructure kar lo
//         const { staff_id, supplier_id, purchase_date, total_amount, item } = value;

//         // Step 3: Sequelize transaction shuru karo
//         const result = await sequelize.transaction(async (t) => {
//             // Step 4: Purchase table mein data insert karo
//             const purchase = await Purchase.create({
//                 staff_id,
//                 supplier_id,
//                 purchase_date,
//                 total_amount
//             }, { transaction: t }); // Transaction ka reference do

//             // Step 5: Har item ke liye PurchaseItem insert karne ke liye data prepare karo
//             const itemsToInsert = item.map((i) => ({
//                 purchase_id: purchase.id, // purchase id foreign key hogi
//                 product_id: i.product_id,
//                 quantity: i.quantity,
//                 cost_price: i.cost_price,
//                 total_price: i.total_price
//             }));

//             // Step 6: Saare items ko bulkCreate ke zariye insert karo
//             await PurchaseItem.bulkCreate(itemsToInsert, { transaction: t });
//             for (const i of itemsToInsert) {
//                 const product = await Product.findByPk(i.product_id, { transaction: t });
//                 if(!product) {
//                     throw new Error(`Product with ID ${i.product_id} not found`);
//                 }
//                 await product.increment('quantity', i.quantity, { transaction: t });
//             }
//             // Step 7: Agar sab kuch sahi ho gaya to purchase object return karo
//             return purchase;
//         });

//         // Step 8: Transaction successfully complete hone ke baad success response do
//         res.status(201).json({
//             message: "Purchase created successfully",
//             data: result
//         });

//     } catch (err) {
//         // Agar koi error aa jaye to console mein dikhayein aur client ko error response bhejein
//         console.error("Purchase creation failed:", err);
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// };

// //Get all purchases with pagination
// export const getAllPurchases = async (req, res) => {
//     try {
//         let { page = 1, limit = 10 } = req.query;
//         page = parseInt(page);
//         limit = parseInt(limit);
//         const offset = (page - 1) * limit;

//         // Purchase aur PurchaseItem ko join karke data fetch karo
//         const { count, rows } = await Purchase.findAndCountAll({
//             include: [{ model: PurchaseItem }],
//             offset,
//             limit
//         });

//         res.status(200).json({
//             message: "Purchases fetched successfully",
//             totalItem: count,
//             totalPages: Math.ceil(count / limit),
//             currentPage: page,
//             data: rows
//         });
//     } catch (err) {
//         console.error("Error getting purchases:", err);
//         res.status(500).json({ message: "Internal server error" });
//     }
// }

// // Get purchase by ID
// export const getPurchaseById = async (req, res) => {
//     const { id } = req.params;
//     try {
//         // Purchase aur PurchaseItem ko join karke purchase fetch karo
//         const purchase = await Purchase.findByPk(id, {
//             include: [{ model: PurchaseItem }]
//         });

//         if (!purchase) return res.status(404).json({ message: "Purchase not found" });

//         res.status(200).json({
//             message: "Purchase fetched successfully",
//             data: purchase
//         });
//     } catch (err) {
//         console.error("Error fetching purchase:", err);
//         res.status(500).json({ message: "Internal server error" });
//     }
// }

// // Update purchase by ID
// export const updatePurchase = async (req, res) => {
//     const { error,value } = PurchaseValidateSchema.validate(req.body);
//     if (error) return res.status(400).json({ message:"validation error" ,error:error.details.map(err => err.message) });

//     const { id } = req.params;
//     try {
//         // Update purchase details
//         const {staff_id,supplier_id,purchase_date,total_amount,item} = value;
//         const updated = await sequelize.transaction(async (t)=>{
//              const purchase = await Purchase.findByPk(id,{transaction: t});
//              if(!purchase) {
//                  return res.status(404).json({ message: "Purchase not found" });
//              }
//              await purchase.update({
//                 staff_id,
//                 supplier_id,
//                 purchase_date,
//                 total_amount
//              }, { transaction: t });

//              // Update PurchaseItem and manage stock
//              // Pehle purane items ka stock decrement karo

//              const oldItems = await PurchaseItem.findAll({ where: { purchase_id: id }, transaction: t });
//               for (const oldItem of oldItems) {
//                  const product = await Product.findByPk(oldItem.product_id, { transaction: t });
//                     if (product) {
//                         await product.decrement('quantity', oldItem.quantity, { transaction: t });
//                     }
//                 }
//              await PurchaseItem.destroy({ where: { purchase_id: id }, transaction: t });
//              const itemsToInsert = item.map((i) => ({
//                  purchase_id: id, // purchase id foreign key hogi
//                  product_id: i.product_id,
//                  quantity: i.quantity,
//                  cost_price: i.cost_price,
//                  total_price: i.total_price
//              }));
//                 await PurchaseItem.bulkCreate(itemsToInsert, { transaction: t });
//                 for (const i of item) {
//     const product = await Product.findByPk(i.product_id, { transaction: t });
//     if (!product) throw new Error(`Product ID ${i.product_id} not found`);
//     await product.increment("quantity", { by: i.quantity, transaction: t });
// }
//                 return Purchase;
//             });
//         // Agar update successful ho jaye to success response do    
//        res.status(200).json({
//             message:   "Purchase updated successfully",
//             data: updated
//         });
//     } catch (err) {
//         console.error("Error updating purchase:", err);
//         res.status(500).json({ message: "Internal server error" });
//     }
// }



// // Delete purchase by ID
// export const deletePurchase = async (req, res) => {
//     const { id } = req.params;
//     try {
//         const deleted= await sequelize.transaction(async (t) => {
//             const purchase = await Purchase.findByPk(id, {transaction: t});
//             if (!purchase) {
//                 return res.status(404).json({ message: "Purchase not found" });
//             }
//             const items = await PurchaseItem.findAll({ where: { purchase_id: id }, transaction: t });
//             for (const item of items) {
//                 const product = await Product.findByPk(item.product_id, { transaction: t });
//                 if (product) {
//                     await product.decrement('quantity', item.quantity, { transaction: t });
//                 }
//             }
//             await PurchaseItem.destroy({ where: { purchase_id: id }, transaction: t });

//             //the delete the purchase
//              await Purchase.destroy({ where: { id }, transaction: t });
//              return purchase;
//         });
//         res.status(200).json({ message: "Purchase deleted", data: deleted });

//     }catch (err) {
//         console.error("Error deleting purchase:", err);
//         res.status(500).json({ message: "Internal server error" });
//     }
// };


import Purchase from "../Models/Purchase.js";
import { PurchaseValidateSchema } from "../Validations/PurchaseValidation.js";
import PurchaseItem from "../Models/PurchaseItem.js";
import sequelize from "../db/sequelize.js";
import Product from "../Models/Product.js";
import supplier from "../Models/supplier.js";
import Staff from "../Models/Staff.js";

// ✅ Create a new purchase
export const CreatePurchase = async (req, res) => {
  try {
    const { error, value } = PurchaseValidateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        message: "Validation error",
        error: error.details.map((err) => err.message),
      });
    }

    const { staff_id, supplier_id, purchase_date, total_amount, item } = value;

    const result = await sequelize.transaction(async (t) => {
      const purchase = await Purchase.create(
        {
          staff_id,
          supplier_id,
          purchase_date,
          total_amount,
        },
        { transaction: t }
      );

      const itemsToInsert = item.map((i) => ({
        purchase_id: purchase.id,
        product_id: i.product_id,
        quantity: i.quantity,
        cost_price: i.cost_price,
        total_price: i.total_price,
      }));

      await PurchaseItem.bulkCreate(itemsToInsert, { transaction: t });

      for (const i of itemsToInsert) {
        const product = await Product.findByPk(i.product_id, { transaction: t });
        if (!product) throw new Error(`Product with ID ${i.product_id} not found`);
        await product.increment("quantity", { by: i.quantity, transaction: t });
      }

      return purchase;
    });

    res.status(201).json({
      message: "Purchase created successfully",
      data: result,
    });
  } catch (err) {
    console.error("Purchase creation failed:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// ✅ Get all purchases
export const getAllPurchases = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 30;
    const offset = (page - 1) * limit;

    const { count, rows } = await Purchase.findAndCountAll({
      offset,
      limit,
      order: [["purchase_date"]],
      include: [
        {
          model: Staff,
          as: "staff",
          attributes: ["id", "name"],
        },
        {
          model: supplier,
          as: "supplier",
          attributes: ["id", "name"],
        },
        {
          model: PurchaseItem,
          as: "items",
          include: [
            {
              model: Product,
              as: "product",
              attributes: ["id", "name", "sku"],
            },
          ],
        },
      ],
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      message: "Purchases fetched successfully",
      totalItem: count,
      totalPages,
      currentPage: page,
      data: rows,
    });
  } catch (error) {
    console.error(" Error fetching purchases:", error);
    res.status(500).json({ message: "Failed to fetch purchases" });
  }
};
//get by id
export const getPurchaseById = async (req, res) => {
  const { id } = req.params;
  try {
    const purchase = await Purchase.findByPk(id, {
        order: [["purchase_date"]],
      include: [
        {
          model: Staff,
          as: "staff",
          attributes: ["id", "name"],
        },
        {
          model: supplier,
          as: "supplier",
          attributes: ["id", "name"],
        },
        {
          model: PurchaseItem,
          as: "items",
          include: [
            {
              model: Product,
              as: "product",
              attributes: ["id", "name", "sku"],
            },
          ],
        },
      ],
    });

    if (!purchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    res.status(200).json({
      message: "Purchase fetched successfully",
      data: purchase,
    });
  } catch (err) {
    console.error("Error fetching purchase:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Update purchase
export const updatePurchase = async (req, res) => {
  const { error, value } = PurchaseValidateSchema.validate(req.body);
  if (error)
    return res.status(400).json({
      message: "Validation error",
      error: error.details.map((err) => err.message),
    });

  const { id } = req.params;
  try {
    const updated = await sequelize.transaction(async (t) => {
      const purchase = await Purchase.findByPk(id, { transaction: t });
      if (!purchase) throw new Error("Purchase not found");

      const { staff_id, supplier_id, purchase_date, total_amount, item } = value;

      await purchase.update(
        {
          staff_id,
          supplier_id,
          purchase_date,
          total_amount,
        },
        { transaction: t }
      );

      const oldItems = await PurchaseItem.findAll({
        where: { purchase_id: id },
        transaction: t,
      });

      for (const oldItem of oldItems) {
        const product = await Product.findByPk(oldItem.product_id, { transaction: t });
        if (product) {
          await product.decrement("quantity", { by: oldItem.quantity, transaction: t });
        }
      }

      await PurchaseItem.destroy({ where: { purchase_id: id }, transaction: t });

      const itemsToInsert = item.map((i) => ({
        purchase_id: id,
        product_id: i.product_id,
        quantity: i.quantity,
        cost_price: i.cost_price,
        total_price: i.total_price,
      }));

      await PurchaseItem.bulkCreate(itemsToInsert, { transaction: t });

      for (const i of itemsToInsert) {
        const product = await Product.findByPk(i.product_id, { transaction: t });
        if (!product) throw new Error(`Product with ID ${i.product_id} not found`);
        await product.increment("quantity", { by: i.quantity, transaction: t });
      }

      return purchase;
    });

    res.status(200).json({
      message: "Purchase updated successfully",
      data: updated,
    });
  } catch (err) {
    console.error("Error updating purchase:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Delete purchase
export const deletePurchase = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await sequelize.transaction(async (t) => {
      const purchase = await Purchase.findByPk(id, { transaction: t });
      if (!purchase) throw new Error("Purchase not found");

      const items = await PurchaseItem.findAll({
        where: { purchase_id: id },
        transaction: t,
      });

      for (const item of items) {
        const product = await Product.findByPk(item.product_id, { transaction: t });
        if (product) {
          await product.decrement("quantity", { by: item.quantity, transaction: t });
        }
      }

      await PurchaseItem.destroy({ where: { purchase_id: id }, transaction: t });
      await Purchase.destroy({ where: { id }, transaction: t });

      return purchase;
    });

    res.status(200).json({ message: "Purchase deleted", data: deleted });
  } catch (err) {
    console.error("Error deleting purchase:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
