| Module     | Purpose                                             |
| ---------- | --------------------------------------------------- |
| `Product`  | Manages items in inventory.                         |
| `Category` | Groups similar products.                            |
| `Supplier` | Who supplies the products.                          |
| `Customer` | Who buys the products.                              |
| `Purchase` | Adds new stock (products purchased from suppliers). |
| `Sale`     | Decreases stock (products sold to customers).       |
| `Staff`    | Employees of the business (can register, login).    |




Core Business Logic (High-Level)

 1. Purchase Flow:
A staff adds a purchase record.

It includes details like supplier_id, total_amount, and date.

This purchase may include many products (ideally via purchase_items table).

Each product’s stock should increase accordingly.

 2. Sale Flow:
A staff adds a sale record.

It includes customer_id, total_amount, and date.

Sale contains multiple items (ideally via sale_items table).

Each product’s stock should decrease accordingly.

 3. Staff Flow:
Staff can register, login (you mentioned this will be added).

JWT authentication should protect all sensitive routes like sale, purchase, etc.

 4. Reports / Relational Data:
Sales by product, top customers, low stock products, etc.

