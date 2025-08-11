import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, InputGroup, Spinner } from 'react-bootstrap';
import { suppliersAPI } from '../services/api';
import { 
  PlusIcon, 
  MagnifyingGlassIcon, 
  PencilIcon, 
  TrashIcon,
  BuildingStorefrontIcon,
  EnvelopeIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
   
  });

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await suppliersAPI.getAll();
      setSuppliers(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch suppliers');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (query.trim()) {
      try {
        const response = await suppliersAPI.search(query);
        setSuppliers(response.data.data);
      } catch (error) {
        toast.error('Search failed');
      }
    } else {
      fetchSuppliers();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSupplier) {
        await suppliersAPI.update(editingSupplier.id, formData);
        toast.success('Supplier updated successfully');
      } else {
        await suppliersAPI.create(formData);
        toast.success('Supplier created successfully');
      }
      setShowModal(false);
      setEditingSupplier(null);
      resetForm();
      fetchSuppliers();
    } catch (error) {
      toast.error(editingSupplier ? 'Failed to update supplier' : 'Failed to create supplier');
    }
  };

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      name: supplier.name,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address
      
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        await suppliersAPI.delete(id);
        toast.success('Supplier deleted successfully');
        fetchSuppliers();
      } catch (error) {
        toast.error('Failed to delete supplier');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: ''
    });
  };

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
                  <h1 className="h3 mb-1">Suppliers</h1>
                  <p className="text-muted mb-0">Manage your supplier network</p>
                </div>
                <Button variant="primary" onClick={() => setShowModal(true)} className="mt-3 mt-sm-0">
                  <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
                  Add Supplier
                </Button>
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
                  placeholder="Search suppliers..."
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

      {/* Suppliers Grid */}
      <Row>
        {suppliers.length > 0 ? (
          suppliers.map((supplier) => (
            <Col md={6} lg={4} key={supplier.id} className="mb-4">
              <Card className="h-100 card-hover">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-success bg-opacity-10 p-2 rounded me-3">
                        <BuildingStorefrontIcon style={{ width: '24px', height: '24px' }} className="text-success" />
                      </div>
                      <div>
                        <h5 className="mb-1">{supplier.name}</h5>
                        <small className="text-muted">Supplier ID: {supplier.id}</small>
                      </div>
                    </div>
                    <div className="d-flex gap-1">
                      <Button variant="outline-primary" size="sm" onClick={() => handleEdit(supplier)}>
                        <PencilIcon style={{ width: '14px', height: '14px' }} />
                      </Button>
                      <Button variant="outline-danger" size="sm" onClick={() => handleDelete(supplier.id)}>
                        <TrashIcon style={{ width: '14px', height: '14px' }} />
                      </Button>
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div className="mb-3">
                    {supplier.contactPerson && (
                      <div className="small text-muted mb-2">
                        <strong>Contact:</strong> {supplier.contactPerson}
                      </div>
                    )}
                    {supplier.email && (
                      <div className="d-flex align-items-center mb-2 small text-muted">
                        <EnvelopeIcon style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                        {supplier.email}
                      </div>
                    )}
                    {supplier.phone && (
                      <div className="d-flex align-items-center mb-2 small text-muted">
                        <PhoneIcon style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                        {supplier.phone}
                      </div>
                    )}
                    {supplier.address && (
                      <div className="small text-muted">
                        <p className="mb-1">{supplier.address}</p>
                        {(supplier.city || supplier.state || supplier.zipCode) && (
                          <p className="mb-0">{supplier.city} {supplier.state} {supplier.zipCode}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* ✅ Products List */}
                  {supplier.Products && supplier.Products.length > 0 && (
                    <div className="mb-3">
                      <h6 className="mb-2">Products</h6>
                      <ul className="list-unstyled mb-0">
                        {supplier.Products.map((product) => (
                          <li key={product.id} className="mb-1 small">
                            <div className="d-flex justify-content-between">
                              <span>{product.name} (Qty: {product.quantity})</span>
                              <span>
                                <strong>Buy:</strong> Rs. {product.buy_price}<br />
                                <strong>Sell:</strong> Rs. {product.sell_price}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Metadata */}
                  <div className="border-top pt-3">
                    <div className="d-flex justify-content-between text-muted small">
                      <span>Total Orders: {supplier.totalOrders || 0}</span>
                      <span>Added: {supplier.createdAt ? new Date(supplier.createdAt).toLocaleDateString() : 'N/A'}</span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <Card className="text-center py-5">
              <Card.Body>
                <BuildingStorefrontIcon style={{ width: '48px', height: '48px' }} className="text-muted mx-auto mb-3" />
                <h5>No suppliers</h5>
                <p className="text-muted">Get started by adding your first supplier.</p>
                <Button variant="primary" onClick={() => setShowModal(true)}>
                  Add Supplier
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )}
      </Row>

      {/* Create/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Company Name</Form.Label>
              <Form.Control
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Contact Person</Form.Label>
              <Form.Control
                type="text"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
              />
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </Form.Group>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>State</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Zip Code</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => {
                setShowModal(false);
                setEditingSupplier(null);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingSupplier ? 'Update' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );

};

export default Suppliers;


