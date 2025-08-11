import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Modal,
  Form,
  Badge,
  Spinner,
} from "react-bootstrap";
import {
  purchasesAPI,
  productsAPI,
  suppliersAPI,
} from "../services/api";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import toast from "react-hot-toast";

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState(null);
  const [viewingPurchase, setViewingPurchase] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const staff_id = localStorage.getItem("staff_id");

  const [formData, setFormData] = useState({
    supplier_id: "",
    item: [
      { product_id: "", quantity: 1, cost_price: 0, total_price: 0 },
    ],
    total_amount: 0,
    status: "pending",
    notes: "",
    staff_id: staff_id,
    purchase_date: "",
  });

  useEffect(() => {
    fetchPurchases();
    fetchProducts();
    fetchSuppliers();
  }, []);

  const fetchPurchases = async () => {
    try {
      const res = await purchasesAPI.getAll();
      const data = res.data?.data;
      setPurchases(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error("Failed to fetch purchases");
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await productsAPI.getAll();
      setProducts(res.data?.data || []);
    } catch {
      toast.error("Failed to fetch products");
    }
  };

  const fetchSuppliers = async () => {
    try {
      const res = await suppliersAPI.getAll();
      setSuppliers(res.data?.data || []);
    } catch {
      toast.error("Failed to fetch suppliers");
    }
  };

  const calculateTotal = (items) => {
    return items.reduce(
      (sum, it) => sum + Number(it.quantity) * Number(it.cost_price),
      0
    );
  };

  // const handleItemChange = (index, field, value) => {
  //   const updatedItems = [...formData.item];
  //   updatedItems[index][field] = value;

  //   // Always update total_price for the item
  //   updatedItems[index].total_price =
  //     Number(updatedItems[index].quantity) *
  //     Number(updatedItems[index].cost_price);

  //   const total_amount = calculateTotal(updatedItems);
  //   setFormData({ ...formData, item: updatedItems, total_amount });
  // };
const handleItemChange = (index, field, value) => {
  const updatedItems = [...formData.item];

  if (field === "product_id") {
    updatedItems[index].product_id = value;

    // Find selected product
    const selectedProduct = products.find((p) => p.id === parseInt(value));
    if (selectedProduct) {
      updatedItems[index].cost_price = selectedProduct.buy_price || 0;
    }
  } else {
    updatedItems[index][field] = value;
  }

  // Always recalculate total_price for the item
  updatedItems[index].total_price =
    Number(updatedItems[index].quantity) * Number(updatedItems[index].cost_price);

  // Update overall total
  const total_amount = calculateTotal(updatedItems);

  setFormData({ ...formData, item: updatedItems, total_amount });
};



  const addItem = () => {
    setFormData({
      ...formData,
      item: [
        ...formData.item,
        { product_id: "", quantity: 1, cost_price: 0, total_price: 0 },
      ],
    });
  };

  const removeItem = (index) => {
    const updatedItems = formData.item.filter((_, i) => i !== index);
    const total_amount = calculateTotal(updatedItems);
    setFormData({ ...formData, item: updatedItems, total_amount });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode && editingPurchase) {
        await purchasesAPI.update(editingPurchase.id, formData);
        toast.success("Purchase updated successfully");
      } else {
        await purchasesAPI.create(formData);
        toast.success("Purchase created successfully");
      }
      setShowModal(false);
      resetForm();
      fetchPurchases();
    } catch {
      toast.error(editMode ? "Failed to update purchase" : "Failed to create purchase");
    }
  };

  const handleEdit = (purchase) => {
    setEditMode(true);
    setEditingPurchase(purchase);
    setFormData({
      supplier_id: purchase.supplier_id,
      item:
        purchase.items?.map((it) => ({
          product_id: it.product_id,
          quantity: it.quantity,
          cost_price: it.cost_price,
          total_price: it.quantity * it.cost_price,
        })) || [{ product_id: "", quantity: 1, cost_price: 0, total_price: 0 }],
      total_amount: purchase.total_amount,
      status: purchase.status,
      notes: purchase.notes,
      staff_id: purchase.staff_id,
      purchase_date: purchase.purchase_date,
    });
    setShowModal(true);
  };

  const handleView = (purchase) => {
    setViewingPurchase(purchase);
    setShowViewModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this purchase?")) return;
    try {
      await purchasesAPI.delete(id);
      toast.success("Purchase deleted successfully");
      fetchPurchases();
    } catch {
      toast.error("Failed to delete purchase");
    }
  };

  const resetForm = () => {
    setFormData({
      supplier_id: "",
      item: [{ product_id: "", quantity: 1, cost_price: 0, total_price: 0 }],
      total_amount: 0,
      status: "pending",
      notes: "",
      staff_id: staff_id,
      purchase_date: "",
    });
    setEditMode(false);
    setEditingPurchase(null);
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "400px" }}
        >
          <Spinner animation="border" variant="primary" style={{ width: "3rem", height: "3rem" }} />
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
              <div>
                <h1 className="h3 mb-1">Purchases</h1>
                <p className="text-muted mb-0">
                  Manage your purchase orders and inventory restocking
                </p>
              </div>
              <Button
                variant="primary"
                className="mt-3 mt-sm-0"
                onClick={() => {
                  resetForm();
                  setShowModal(true);
                }}
              >
                <PlusIcon style={{ width: "16px", height: "16px", marginRight: "5px" }} />
                New Purchase
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Purchases Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Purchase Orders ({purchases.length})</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-responsive">
                <Table striped hover className="mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th>Purchase ID</th>
                      <th>Supplier</th>
                      <th>Staff</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchases.map((purchase) => (
                      <tr key={purchase.id}>
                        <td>#{purchase.id}</td>
                        <td>{purchase.supplier?.name || "N/A"}</td>
                        <td>{purchase.staff?.name || "N/A"}</td>
                        <td>
                          <Badge bg="primary">${purchase.total_amount}</Badge>
                        </td>
                        <td>{new Date(purchase.purchase_date).toLocaleDateString()}</td>
                        <td>
                          <div className="d-flex gap-1">
                            <Button
                              variant="outline-success"
                              size="sm"
                              onClick={() => handleView(purchase)}
                            >
                              <EyeIcon style={{ width: "14px", height: "14px" }} />
                            </Button>
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => handleEdit(purchase)}
                            >
                              <PencilIcon style={{ width: "14px", height: "14px" }} />
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDelete(purchase.id)}
                            >
                              <TrashIcon style={{ width: "14px", height: "14px" }} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Create/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? "Edit Purchase" : "Add Purchase"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {/* Supplier */}
            <Form.Group className="mb-3">
              <Form.Label>Supplier</Form.Label>
              <Form.Select
                value={formData.supplier_id}
                onChange={(e) => setFormData({ ...formData, supplier_id: e.target.value })}
              >
                <option value="">Select Supplier</option>
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            {/* Purchase Date */}
            <Form.Group className="mb-3">
              <Form.Label>Purchase Date</Form.Label>
              <Form.Control
                type="date"
                value={formData.purchase_date}
                onChange={(e) => setFormData({ ...formData, purchase_date: e.target.value })}
              />
            </Form.Group>

            {/* Items */}
            <h5>Items</h5>
            <Table bordered>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Buy Price</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {formData.item.map((it, idx) => (
                  <tr key={idx}>
                    <td>
                      {/* <Form.Select
                        value={it.product_id}
                        onChange={(e) => handleItemChange(idx, "product_id", e.target.value)}
                      >
                        <option value="">Select Product</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </Form.Select> */}
                      <Form.Select
  value={it.product_id}
  onChange={(e) => handleItemChange(idx, "product_id", e.target.value)}
>
  <option value="">Select Product</option>
  {products.map((p) => (
    <option key={p.id} value={p.id}>
      {p.name}
    </option>
  ))}
</Form.Select>

                    </td>
                    <td>
                      <Form.Control
                        type="number"
                        min="1"
                        value={it.quantity}
                        onChange={(e) => handleItemChange(idx, "quantity", e.target.value)}
                      />
                    </td>
                    <td>
                      <Form.Control
                        type="number"
                        min="0"
                        value={it.cost_price}
                        onChange={(e) => handleItemChange(idx, "cost_price", e.target.value)}
                      />
                    </td>
                    <td>{(it.quantity * it.cost_price).toFixed(2)}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => removeItem(idx)}>
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Button variant="secondary" onClick={addItem}>
              + Add Item
            </Button>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            {editMode ? "Update" : "Save"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* View Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Purchase Order #{viewingPurchase?.id}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewingPurchase && (
            <>
              <p><strong>Supplier:</strong> {viewingPurchase.supplier?.name}</p>
              <p><strong>Staff:</strong> {viewingPurchase.staff?.name}</p>
              <p><strong>Total Amount:</strong> ${viewingPurchase.total_amount}</p>
              <p><strong>Date:</strong> {new Date(viewingPurchase.purchase_date).toLocaleString()}</p>

              <h6 className="mt-3">Items</h6>
              <Table bordered size="sm">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Qty</th>
                    <th>Unit Cost</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {viewingPurchase.items?.map((it) => (
                    <tr key={it.id}>
                      <td>{it.product?.name}</td>
                      <td>{it.product?.sku}</td>
                      <td>{it.quantity}</td>
                      <td>${it.cost_price}</td>
                      <td>${(it.quantity * it.cost_price).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Purchases;


