// DashboardController.js
import { Customer, Product, Staff, Supplier, Category, Purchase, PurchaseItem, Sale, SaleItem } from '../Models/index.js';
import sequelize from '../db/sequelize.js';
import { Op } from 'sequelize';

export const getDashboardData = async (req, res) => {
  try {
    // Total sales revenue (quantity * sell_price)
    const totalSalesAmount = await SaleItem.findOne({
      attributes: [[sequelize.literal('SUM(quantity * sell_price)'), 'total']],
    });

    const totalPurchaseAmount = await Purchase.findOne({
      attributes: [[sequelize.fn('sum', sequelize.col('total_amount')), 'sum']],
    });

    const totalPurchaseQty = await PurchaseItem.findOne({
      attributes: [[sequelize.fn('sum', sequelize.col('quantity')), 'sum']],
    });

    const staffCount = await Staff.count();
    const customerCount = await Customer.count();
    const productCount = await Product.count();
    const supplierCount = await Supplier.count();
    const categoryCount = await Category.count();
    const purchaseCount = await Purchase.count();
    const saleCount = await Sale.count();

    res.status(200).json({
      totalSalesAmount: totalSalesAmount?.dataValues.total || 0,
      totalPurchaseAmount: totalPurchaseAmount?.dataValues.sum || 0,
      totalPurchaseQty: totalPurchaseQty?.dataValues.sum || 0,
      staffCount,
      customerCount,
      productCount,
      supplierCount,
      categoryCount,
      purchaseCount,
      saleCount,
    });
  } catch (error) {
    console.error("IMS Dashboard stats error:", error);
    res.status(500).json({ message: "Failed to fetch dashboard stats", error });
  }
};


// 📆 FILTERED DASHBOARD BY DATE / MONTH
export const getDashboardDataByFilter = async (req, res) => {
  try {
    //  Always safely get body values (even if body is missing)
    const { date, month, year } = req.body || {};

    //  Handle case when no filters are provided
    if (!date && (!month || !year)) {
      return res.status(400).json({ message: "Please provide either date or month and year" });
    }

    let dateFilter = {};

    // 🔎 Daily Filter
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      dateFilter = {
        created_at: {
          [Op.between]: [start, end]
        }
      };
    }

    // 🔎 Monthly Filter
    else if (month && year) {
      const start = new Date(`${year}-${month}-01`);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);
      end.setDate(0);
      end.setHours(23, 59, 59, 999);

      dateFilter = {
        created_at: {
          [Op.between]: [start, end]
        }
      };
    }

    //  Stats
    const [totalSales, salesCount] = await Promise.all([
      Sale.sum("total_amount", { where: dateFilter }),
      Sale.count({ where: dateFilter })
    ]);

    const filteredSales = await Sale.findAll({
      where: dateFilter,
      attributes: ["id"]
    });

    const saleIds = filteredSales.map(sale => sale.id);

    const totalItemsSold = saleIds.length > 0 ? await SaleItem.sum("quantity", {
          where: {
            sale_id: {
              [Op.in]: saleIds
            }
          }
        }) || 0
      : 0;

    //  Response
    res.status(200).json({
      message: "Filtered dashboard data retrieved successfully",
      data: {
        totalSales: totalSales || 0,
        salesCount,
        totalItemsSold
      }
    });

  } catch (err) {
    console.error("Dashboard filter error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};