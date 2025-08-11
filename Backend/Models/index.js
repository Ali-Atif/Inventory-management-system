import Sequelize from "../db/sequelize.js";
import { DataTypes } from "sequelize";

import Staff from "./Staff.js";
import Product from "./Product.js";
import Category from "./Category.js";
import Customer from "./customer.js";
import Purchase from "./Purchase.js";
import Sale from "./sale.js";
import SaleItem from "./SaleItem.js";
import Supplier from "./supplier.js";
import PurchaseItem from "./PurchaseItem.js";

//initialize models
Staff.init(Sequelize, DataTypes);
Product.init(Sequelize, DataTypes);
Category.init(Sequelize, DataTypes);
Customer.init(Sequelize, DataTypes);
Purchase.init(Sequelize, DataTypes);
Sale.init(Sequelize, DataTypes);
SaleItem.init(Sequelize, DataTypes);
Supplier.init(Sequelize, DataTypes);
PurchaseItem.init(Sequelize, DataTypes);


const models = {
  Staff,
  Product,
  Category,
  Customer,
  Purchase,
  Sale,
  SaleItem,
  Supplier,
  PurchaseItem,
};
Object.values(models).forEach(model => {
  if (model.associate) {
    model.associate(models);
  }
});

//EXPORT MODELS
export { Staff, Product, Category, Customer, Purchase, Sale, SaleItem, Supplier,PurchaseItem };
