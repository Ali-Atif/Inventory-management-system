import { Op } from "sequelize";
import {
  Product,
  Customer,
  Staff,
  Supplier,
  Category,
  Sale,
  SaleItem,
  Purchase,
  PurchaseItem,
} from "../Models/index.js";

export const globalSearch = async (req, res) => {
  const query = req.query.q;
  if (!query || query.trim() === "") {
    return res.status(400).json({ message: "Search query is required" });
  }

  try {
    const searchCondition = { [Op.like]: `%${query}%` };
    const result = {};

    // 🔍 Products
    const products = await Product.findAll({
      where: {
        [Op.or]: [
          { name: searchCondition },
          { barcode: searchCondition },
          { sku: searchCondition },
        ],
      },
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: Supplier, as: "supplier", attributes: ["id", "name"] },
      ],
      limit: 15,
    });
    if (products.length) result.products = products;

    // 👥 Customers + unke khareede products
    const customers = await Customer.findAll({
      where: {
        [Op.or]: [
          { name: searchCondition },
          { email: searchCondition },
        ],
      },
      include: [
        {
          model: Sale,
          as: "sales",
          include: [
            {
              model: SaleItem,
              as: "SaleItems",
              include: [{ model: Product, as: "product" }],
            },
          ],
        },
      ],
      limit: 15,
    });
    if (customers.length) result.customers = customers;

    // 👷 Staff + unki sales & purchases
    const staff = await Staff.findAll({
      where: {
        [Op.or]: [
          { name: searchCondition },
          { email: searchCondition },
          { role: searchCondition },
        ],
      },
      include: [
        {
          model: Sale,
          as: "Sales",
          include: [
            {
              model: SaleItem,
              as: "SaleItems",
              include: [{ model: Product, as: "product" }],
            },
          ],
        },
        {
          model: Purchase,
          as: "purchases",
          include: [
            {
              model: PurchaseItem,
              as: "items",
              include: [{ model: Product, as: "product" }],
            },
          ],
        },
      ],
      limit: 15,
    });
    if (staff.length) result.staff = staff;

    //  Suppliers + unke diye gaye products
    const suppliers = await Supplier.findAll({
      where: {
        [Op.or]: [
          { name: searchCondition },
          { email: searchCondition },
        ],
      },
      include: [
        {
          model: Product,
          as: "Products",
          include: [
            { model: Category, as: "category", attributes: ["id", "name"] },
          ],
        },
        {
          model: Purchase,
          as: "Purchases",
          include: [
            {
              model: PurchaseItem,
              as: "items",
              include: [{ model: Product, as: "product" }],
            },
          ],
        },
      ],
      limit: 15,
    });
    if (suppliers.length) result.suppliers = suppliers;

    // 🗃️ Categories + products
    const categories = await Category.findAll({
      where: {
        [Op.or]: [
          { name: searchCondition },
          { description: searchCondition },
        ],
      },
      include: [
        {
          model: Product,
          as: "Products",
          include: [
            { model: Supplier, as: "supplier", attributes: ["id", "name"] },
          ],
        },
      ],
      limit: 15,
    });
    if (categories.length) result.categories = categories;

    // 📦 Purchases (only if they contain matching product)
    const purchases = await Purchase.findAll({
      include: [
        { model: Supplier, as: "supplier", attributes: ["id", "name"] },
        { model: Staff, as: "staff", attributes: ["id", "name"] },
        {
          model: PurchaseItem,
          as: "items",
          include: [
            {
              model: Product,
              as: "product",
              where: {
                [Op.or]: [
                  { name: searchCondition },
                  { sku: searchCondition },
                  { barcode: searchCondition },
                ],
              },
            },
          ],
        },
      ],
      limit: 15,
    });
    if (purchases.length) result.purchases = purchases;

    return res.status(200).json({ data: result });
  } catch (error) {
    console.error("Global search error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
