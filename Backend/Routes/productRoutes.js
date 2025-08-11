// import express from "express";
// import { verifyToken } from "../Middleware/authentication.js";
// import { IsAdmin } from "../Middleware/IsAdmin.js";
// import {
//     createProduct,
//     getAllProducts,
//     getProductById,
//     updateProduct,
//     deleteProduct,
//     getLowStockThreshold,
//     searchProduct
// } from "../Controllers/ProductController.js";
// const router = express.Router();
// router.get("/", getAllProducts);
// router.get("/:id", getProductById);
// router.post("/", createProduct);
// router.put("/:id", updateProduct);
// router.delete("/:id", deleteProduct);
// router.get("/low-stock",verifyToken,IsAdmin,getLowStockThreshold);
// router.get("/search",searchProduct)
// export default router;

import express from "express";
import { verifyToken } from "../Middleware/authentication.js";
import { IsAdmin } from "../Middleware/IsAdmin.js";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getLowStockThreshold,
  searchProduct
} from "../Controllers/ProductController.js";

const router = express.Router();

// Routes must be ordered carefully
router.get("/search", searchProduct);
router.get("/low-stock", verifyToken, IsAdmin, getLowStockThreshold);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
