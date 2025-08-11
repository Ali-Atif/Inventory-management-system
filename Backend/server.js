import express from "express";
import dotenv from "dotenv";
import saleRoutes from "./Routes/SaleRoutes.js";
import purchaseRoutes from "./Routes/PurchaseRoutes.js";
import productRoutes from "./Routes/productRoutes.js";
import supplierRoutes from "./Routes/supplierRoutes.js";
import categoryRoutes from "./Routes/categoryRoutes.js";
import staffRoutes from "./Routes/staffRoutes.js";
import customerRoutes from "./Routes/CustomerRoutes.js";
import DashboardRoutes from './Routes/DashboardRoutes.js';
// import AuthRoutes from './Routes/authRoutes.js';
import globalSearchRoutes from "./Routes/GlobalSearchRoutes.js";

import bodyParser from "body-parser";
import cors from "cors";
import sequelize from "./db/sequelize.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ✅ Route mounts only — no global verifyToken or IsAdmin here
app.use("/api/sales", saleRoutes);
app.use("/api/purchases", purchaseRoutes);
app.use("/api/products", productRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/customers", customerRoutes);
app.use('/api/dashboard', DashboardRoutes);
// app.use('/api/auth', AuthRoutes);
app.use('/api/search', globalSearchRoutes);

app.use((err, req, res, next) => {
  console.error("🔥 Unhandled error:", err); // Log the real error
  res.status(500).json({ message: err.message || "Internal Server Error" });
});
// ✅ DB & server start
sequelize.authenticate()
  .then(() => {
    console.log("Database connected");
    app.listen(process.env.PORT || 3000, () => {
      console.log(`Server running on port ${process.env.PORT || 3000}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB:", err);
  });
