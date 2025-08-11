import express from "express";
import {
  CreateCategory,
  getAllCategory,
  getCategoryById,
  updateCategory,
  deleteCategory,
  searchCategoryWithProducts
} from "../Controllers/CategoryController.js";

const router = express.Router();
router.get('/search', searchCategoryWithProducts);
router.post("/", CreateCategory);
router.get("/", getAllCategory);
router.get("/:id", getCategoryById);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);
export default router;
