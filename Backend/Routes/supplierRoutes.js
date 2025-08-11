import express from "express";
import {
  searchSupplier,
  NewSupplier,
  getAllSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier
} from "../Controllers/SupplierController.js";

const router = express.Router();
router.get('/search', searchSupplier);
router.post("/", NewSupplier);
router.get("/", getAllSuppliers);
router.get("/:id", getSupplierById);
router.put("/:id", updateSupplier);
router.delete("/:id", deleteSupplier);
export default router;