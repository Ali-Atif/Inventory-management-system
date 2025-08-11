  import express from "express";
  import {
    searchCustomerWithSales,
    getAllCustomers,
    getCustomerById,
    CreateCustomer,
    UpdateCustomer,
    DeleteCustomer,
  } from "../Controllers/CustomerController.js";

  const router = express.Router();
 router.get('/search', searchCustomerWithSales);
  router.post("/", CreateCustomer);
  router.get("/", getAllCustomers);
  router.get("/:id", getCustomerById);
  router.put("/:id", UpdateCustomer);
  router.delete("/:id", DeleteCustomer);

  export default router;
