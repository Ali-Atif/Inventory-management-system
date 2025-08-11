import express from "express";

import {
    getAllSales,
    getSaleById,
    CreateSale,
    updateSale,
    deleteSale
} from "../Controllers/saleController.js";
const router = express.Router();

router.get("/", getAllSales);
router.get("/:id", getSaleById);
router.post("/", CreateSale);
router.put("/:id", updateSale);
router.delete("/:id", deleteSale);

export default router;
// This file defines the routes for sales operations, including getting all sales, getting a sale by ID, creating a new sale, updating an existing sale, and deleting a sale. Each route is linked to its corresponding controller function for handling the request and response logic.
// The routes are organized under the "/sales" path, and the router is exported for use in the main application file. The operations include CRUD functionalities for sales records, allowing for comprehensive management of sales data in the inventory system.
// The router uses the Express framework to define the routes and link them to the appropriate controller functions.
// The routes are structured to handle HTTP requests for sales, providing endpoints for creating, reading, updating, and deleting sales records in the inventory management system.
// The router is designed to be modular, allowing for easy integration into the main application and facilitating the management of sales operations within the inventory system.
// The router is set up to handle various sales-related operations, providing a clear and organized structure for the sales-related API endpoints.