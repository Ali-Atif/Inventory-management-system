import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Modal, Form, InputGroup, Badge, Spinner } from 'react-bootstrap';
import { productsAPI, categoriesAPI,suppliersAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Products = () => {
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showLowStock, setShowLowStock] = useState(false);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    barcode: '',
    category_id: '',
    supplier_id: '',
    quantity: '',
    buy_price: '',
    sell_price: '',
    expiry_date: '',
    low_stock_threshold: ''
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
      fetchSuppliers(); // <-- add this
    if (isAdmin()) {
      fetchLowStockProducts();
    }
  }, []);

  const mapProductData = (data) =>
    data.map(p => ({
      ...p
    }));

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(mapProductData(response.data.data));
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch categories');
    }
  };
  const fetchSuppliers = async () => {
  try {
    const response = await suppliersAPI.getAll();
    setSuppliers(response.data.data);
  } catch (error) {
    toast.error("Failed to fetch suppliers");
  }
};

  const fetchLowStockProducts = async () => {
    try {
      const response = await productsAPI.getLowStock();
      setLowStockProducts(mapProductData(response.data.data));
    } catch (error) {
      console.error('Failed to fetch low stock products');
    }
  };

  const handleSearch = async (query) => {
    if (query.trim()) {
      try {
        const response = await productsAPI.search(query);
        setProducts(mapProductData(response.data.data));
      } catch (error) {
        toast.error('Search failed');
      }
    } else {
      fetchProducts();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await productsAPI.update(editingProduct.id, formData);
        toast.success('Product updated successfully');
      } else {
        await productsAPI.create(formData);
        toast.success('Product created successfully');
      }
      setShowModal(false);
      setEditingProduct(null);
      resetForm();
      fetchProducts();
    } catch (error) {
      toast.error(editingProduct ? 'Failed to update product' : 'Failed to create product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.delete(id);
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      sku: '',
      barcode: '',
      category_id: '',
      supplier_id: '',
      quantity: '',
      buy_price: '',
      sell_price: '',
      expiry_date: '',
      low_stock_threshold: ''
    });
  };

  const filteredProducts = showLowStock
    ? Array.isArray(lowStockProducts) ? lowStockProducts : []
    : Array.isArray(products) ? products : [];

  if (loading) {
    return (
      <Container className="py-5">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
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
            <Card.Body>
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
                <div>
                  <h1 className="h3 mb-1">Products</h1>
                  <p className="text-muted mb-0">Manage your product inventory</p>
                </div>
                <div className="d-flex gap-2 mt-3 mt-sm-0">
                  <Button variant="primary" onClick={() => setShowModal(true)}>
                    <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
                    Add Product
                  </Button>
                  {isAdmin() && (
                    <Button
                      variant={showLowStock ? 'danger' : 'outline-danger'}
                      onClick={() => setShowLowStock(!showLowStock)}
                    >
                      <ExclamationTriangleIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
                      {showLowStock ? 'Show All' : 'Low Stock'}
                    </Button>
                  )}
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Search */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <InputGroup>
                <InputGroup.Text>
                  <MagnifyingGlassIcon style={{ width: '16px', height: '16px' }} />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    handleSearch(e.target.value);
                  }}
                />
              </InputGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Products Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">
                {showLowStock ? 'Low Stock Products' : 'All Products'} ({filteredProducts.length})
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-responsive">
                <Table striped hover className="mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th>Name</th>
                      <th>SKU</th>
                      <th>Barcode</th>
                      <th>Category</th>
                      <th>Supplier ID</th>
                      <th>Quantity</th>
                      <th>Buy Price</th>
                      <th>Sell Price</th>
                      <th>Expiry Date</th>
                      <th>Low Stock Threshold</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.sku}</td>
                        <td>{product.barcode}</td>
                        <td>{categories.find(cat => cat.id === product.category_id)?.name || 'N/A'}</td>
                        <td> {suppliers.find(s => s.id === product.supplier_id)?.name || "N/A"}</td>
                        <td>
                          <Badge bg={product.quantity <= (product.low_stock_threshold || 10) ? 'danger' : 'success'}>
                            {product.quantity}
                          </Badge>
                        </td>
                        <td>{product.buy_price}</td>
                        <td>{product.sell_price}</td>
                        <td>{product.expiry_date || 'N/A'}</td>
                        <td>{product.low_stock_threshold}</td>
                        <td>
                          <div className="d-flex gap-1">
                            <Button variant="outline-primary" size="sm" onClick={() => handleEdit(product)}>
                              <PencilIcon style={{ width: '14px', height: '14px' }} />
                            </Button>
                            <Button variant="outline-danger" size="sm" onClick={() => handleDelete(product.id)}>
                              <TrashIcon style={{ width: '14px', height: '14px' }} />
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

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingProduct ? 'Edit Product' : 'Add New Product'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>SKU</Form.Label>
                  <Form.Control
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Barcode</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.barcode}
                    onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    required
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                {/* <Form.Group className="mb-3">
                  <Form.Label>Supplier ID</Form.Label>
                  <Form.Control
                    type="number"
                    value={formData.supplier_id}
                    onChange={(e) => setFormData({ ...formData, supplier_id: e.target.value })}
                  />
                </Form.Group> */}
                <Form.Group className="mb-3">
  <Form.Label>Supplier</Form.Label>
  <Form.Select
    required
    value={formData.supplier_id}
    onChange={(e) => setFormData({ ...formData, supplier_id: e.target.value })}
  >
    <option value="">Select Supplier</option>
    {suppliers.map((supplier) => (
      <option key={supplier.id} value={supplier.id}>
        {supplier.name}
      </option>
    ))}
  </Form.Select>
</Form.Group>

              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Buy Price</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    value={formData.buy_price}
                    onChange={(e) => setFormData({ ...formData, buy_price: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Sell Price</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    value={formData.sell_price}
                    onChange={(e) => setFormData({ ...formData, sell_price: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Expiry Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={formData.expiry_date || ''}
                    onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Low Stock Threshold</Form.Label>
                  <Form.Control
                    type="number"
                    value={formData.low_stock_threshold}
                    onChange={(e) => setFormData({ ...formData, low_stock_threshold: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => {
              setShowModal(false);
              setEditingProduct(null);
              resetForm();
            }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingProduct ? 'Update' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>

//     <Container className="py-4">
//   {/* Header */}
//   <Row className="mb-4">
//     <Col>
//       <Card className="shadow-sm border-0 rounded-4">
//         <Card.Body className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
//           <div>
//             <h1 className="fw-bold mb-1">📦 Products</h1>
//             <small className="text-muted">Manage and track your inventory</small>
//           </div>
//           <div className="d-flex gap-2 mt-3 mt-sm-0">
//             <Button variant="primary" className="rounded-pill px-3 d-flex align-items-center" onClick={() => setShowModal(true)}>
//               <PlusIcon className="me-1" style={{ width: '16px', height: '16px' }} />
//               Add Product
//             </Button>
//             {isAdmin() && (
//               <Button
//                 variant={showLowStock ? 'danger' : 'outline-danger'}
//                 className="rounded-pill px-3 d-flex align-items-center"
//                 onClick={() => setShowLowStock(!showLowStock)}
//               >
//                 <ExclamationTriangleIcon className="me-1" style={{ width: '16px', height: '16px' }} />
//                 {showLowStock ? 'Show All' : 'Low Stock'}
//               </Button>
//             )}
//           </div>
//         </Card.Body>
//       </Card>
//     </Col>
//   </Row>

//   {/* Search */}
//   <Row className="mb-4">
//     <Col>
//       <Card className="shadow-sm border-0 rounded-4">
//         <Card.Body>
//           <InputGroup>
//             <InputGroup.Text className="bg-light border-0">
//               <MagnifyingGlassIcon style={{ width: '16px', height: '16px' }} />
//             </InputGroup.Text>
//             <Form.Control
//               className="border-0 shadow-none"
//               type="text"
//               placeholder="Search products..."
//               value={searchQuery}
//               onChange={(e) => {
//                 setSearchQuery(e.target.value);
//                 handleSearch(e.target.value);
//               }}
//             />
//           </InputGroup>
//         </Card.Body>
//       </Card>
//     </Col>
//   </Row>

//   {/* Products Table */}
//   <Row>
//     <Col>
//       <Card className="shadow-sm border-0 rounded-4">
//         <Card.Header className="bg-white border-0 py-3">
//           <h5 className="fw-semibold mb-0">
//             {showLowStock ? 'Low Stock Products' : 'All Products'} 
//             <span className="text-muted"> ({filteredProducts.length})</span>
//           </h5>
//         </Card.Header>
//         <Card.Body className="p-0">
//           <div className="table-responsive">
//             <Table hover className="align-middle mb-0">
//               <thead className="bg-light">
//                 <tr>
//                   <th>Name</th>
//                   <th>SKU</th>
//                   <th>Barcode</th>
//                   <th>Category</th>
//                   <th>Supplier ID</th>
//                   <th>Quantity</th>
//                   <th>Buy Price</th>
//                   <th>Sell Price</th>
//                   <th>Expiry Date</th>
//                   <th>Low Stock Threshold</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredProducts.map((product) => (
//                   <tr key={product.id}>
//                     <td className="fw-semibold">{product.name}</td>
//                     <td>{product.sku}</td>
//                     <td>{product.barcode}</td>
//                     <td>{categories.find(cat => cat.id === product.category_id)?.name || 'N/A'}</td>
//                     <td>{product.supplier_id}</td>
//                     <td>
//                       <Badge
//                         bg={product.quantity <= (product.low_stock_threshold || 10) ? 'danger' : 'success'}
//                         className="px-3 py-2 rounded-pill"
//                       >
//                         {product.quantity}
//                       </Badge>
//                     </td>
//                     <td>Rs. {product.buy_price}</td>
//                     <td>Rs. {product.sell_price}</td>
//                     <td>{product.expiry_date || 'N/A'}</td>
//                     <td>{product.low_stock_threshold}</td>
//                     <td>
//                       <div className="d-flex gap-1">
//                         <Button variant="outline-primary" size="sm" className="rounded-circle" onClick={() => handleEdit(product)}>
//                           <PencilIcon style={{ width: '14px', height: '14px' }} />
//                         </Button>
//                         <Button variant="outline-danger" size="sm" className="rounded-circle" onClick={() => handleDelete(product.id)}>
//                           <TrashIcon style={{ width: '14px', height: '14px' }} />
//                         </Button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </div>
//         </Card.Body>
//       </Card>
//     </Col>
//   </Row>

//   {/* Modal */}
//   <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
//     <Modal.Header closeButton className="border-0">
//       <Modal.Title className="fw-bold">
//         {editingProduct ? 'Edit Product' : 'Add New Product'}
//       </Modal.Title>
//     </Modal.Header>
//     <Form onSubmit={handleSubmit}>
//       <Modal.Body>
//         {/* Form fields same as before but inside a cleaner layout */}
//         {/* ... keep your form fields here ... */}
//       </Modal.Body>
//       <Modal.Footer className="border-0">
//         <Button variant="secondary" className="rounded-pill px-3" onClick={() => {
//           setShowModal(false);
//           setEditingProduct(null);
//           resetForm();
//         }}>
//           Cancel
//         </Button>
//         <Button variant="primary" className="rounded-pill px-3" type="submit">
//           {editingProduct ? 'Update' : 'Create'}
//         </Button>
//       </Modal.Footer>
//     </Form>
//   </Modal>
// </Container>

  );
};

export default Products;
