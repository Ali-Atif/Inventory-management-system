import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, InputGroup, Spinner,Table } from 'react-bootstrap';
import { customersAPI } from '../services/api';
import { 
  PlusIcon, 
  MagnifyingGlassIcon, 
  PencilIcon, 
  TrashIcon,
  UsersIcon,
  EnvelopeIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showSalesModal, setShowSalesModal] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
 
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await customersAPI.getAll();
      setCustomers(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (query.trim()) {
      try {
        const response = await customersAPI.search(query);
        setCustomers(response.data.data);
      } catch (error) {
        toast.error('Search failed');
      }
    } else {
      fetchCustomers();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingCustomer) {
        await customersAPI.update(editingCustomer.id, formData);
        toast.success('Customer updated successfully');
      } else {
        await customersAPI.create(formData);
        toast.success('Customer created successfully');
      }
      setShowModal(false);
      setEditingCustomer(null);
      resetForm();
      fetchCustomers();
    } catch (error) {
      toast.error(editingCustomer ? 'Failed to update customer' : 'Failed to create customer');
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      // city: customer.city,
      // state: customer.state,
      // zipCode: customer.zipCode,
      // notes: customer.notes
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await customersAPI.delete(id);
        toast.success('Customer deleted successfully');
        fetchCustomers();
      } catch (error) {
        toast.error('Failed to delete customer');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      notes: ''
    });
  };

    const handleShowSalesModal = (customer) => {
    setSelectedCustomer(customer);
    setShowSalesModal(true);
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

  // return (
  //   <Container className="py-4">
  //     {/* Header */}
  //     <Row className="mb-4">
  //       <Col>
  //         <Card>
  //           <Card.Body>
  //             <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
  //               <div>
  //                 <h1 className="h3 mb-1">Customers</h1>
  //                 <p className="text-muted mb-0">Manage your customer database</p>
  //               </div>
  //               <Button variant="primary" onClick={() => setShowModal(true)} className="mt-3 mt-sm-0">
  //                 <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} /> Add Customer
  //               </Button>
  //             </div>
  //           </Card.Body>
  //         </Card>
  //       </Col>
  //     </Row>

  //     {/* Search */}
  //     <Row className="mb-4">
  //       <Col>
  //         <Card>
  //           <Card.Body>
  //             <InputGroup>
  //               <InputGroup.Text>
  //                 <MagnifyingGlassIcon style={{ width: '16px', height: '16px' }} />
  //               </InputGroup.Text>
  //               <Form.Control
  //                 type="text"
  //                 placeholder="Search customers..."
  //                 value={searchQuery}
  //                 onChange={(e) => {
  //                   setSearchQuery(e.target.value);
  //                   handleSearch(e.target.value);
  //                 }}
  //               />
  //             </InputGroup>
  //           </Card.Body>
  //         </Card>
  //       </Col>
  //     </Row>

  //     {/* Customers Grid */}
  //     <Row>
  //       {customers.length > 0 ? (
  //         customers.map((customer) => (
  //           <Col md={6} lg={4} key={customer.id} className="mb-4">
  //             <Card className="h-100">
  //               <Card.Body>
  //                 <div className="d-flex justify-content-between align-items-start mb-3">
  //                   <div className="d-flex align-items-center">
  //                     <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
  //                       <UsersIcon style={{ width: '24px', height: '24px' }} className="text-primary" />
  //                     </div>
  //                     <div>
  //                       <h5 className="mb-1">{customer.name}</h5>
  //                       <small className="text-muted">Customer ID: {customer.id}</small>
  //                     </div>
  //                   </div>
  //                   <div className="d-flex gap-1">
  //                     <Button variant="outline-primary" size="sm" onClick={() => handleEdit(customer)}>
  //                       <PencilIcon style={{ width: '14px', height: '14px' }} />
  //                     </Button>
  //                     <Button variant="outline-danger" size="sm" onClick={() => handleDelete(customer.id)}>
  //                       <TrashIcon style={{ width: '14px', height: '14px' }} />
  //                     </Button>
  //                   </div>
  //                 </div>

  //                 <div className="mb-3 text-muted small">
  //                   {customer.email && (
  //                     <div className="d-flex align-items-center mb-2">
  //                       <EnvelopeIcon style={{ width: '16px', height: '16px', marginRight: '8px' }} /> {customer.email}
  //                     </div>
  //                   )}
  //                   {customer.phone && (
  //                     <div className="d-flex align-items-center mb-2">
  //                       <PhoneIcon style={{ width: '16px', height: '16px', marginRight: '8px' }} /> {customer.phone}
  //                     </div>
  //                   )}
  //                   {customer.address && <p className="mb-1">{customer.address}</p>}
  //                 </div>

  //                 <div className="border-top pt-2 small text-muted">
  //                   <div className="d-flex justify-content-between">
  //                     <span>Total Orders: {customer.sales?.length || 0}</span>
  //                     <span>
  //                       Total Spent: Rs. {customer.sales?.reduce((acc, s) => acc + parseFloat(s.total_amount), 0).toLocaleString()}
  //                     </span>
  //                   </div>
  //                   {customer.sales?.length > 0 && (
  //                     <ul className="mt-2 list-unstyled">
  //                       {customer.sales.slice(0, 2).map((sale, idx) => (
  //                         <li key={idx}>
  //                           {new Date(sale.sale_date).toLocaleDateString()} - Rs. {parseFloat(sale.total_amount).toLocaleString()}
  //                         </li>
  //                       ))}
  //                     </ul>
  //                   )}
  //                   {customer.sales?.length > 0 && (
  //                     <Button variant="outline-secondary" size="sm" className="mt-2 w-100" onClick={() => handleShowSalesModal(customer)}>
  //                       View Full Sales
  //                     </Button>
  //                   )}
  //                 </div>
  //               </Card.Body>
  //             </Card>
  //           </Col>
  //         ))
  //       ) : (
  //         <Col>
  //           <Card className="text-center py-5">
  //             <Card.Body>
  //               <UsersIcon style={{ width: '48px', height: '48px' }} className="text-muted mx-auto mb-3" />
  //               <h5>No customers</h5>
  //               <p className="text-muted">Get started by adding your first customer.</p>
  //               <Button variant="primary" onClick={() => setShowModal(true)}>Add Customer</Button>
  //             </Card.Body>
  //           </Card>
  //         </Col>
  //       )}
  //     </Row>

  //     {/* Customer Modal */}
  //     <Modal show={showModal} onHide={() => { setShowModal(false); setEditingCustomer(null); resetForm(); }} size="lg">
  //       <Modal.Header closeButton>
  //         <Modal.Title>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</Modal.Title>
  //       </Modal.Header>
  //       <Form onSubmit={handleSubmit}>
  //         <Modal.Body>
  //           <Form.Group className="mb-3">
  //             <Form.Label>Name</Form.Label>
  //             <Form.Control type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
  //           </Form.Group>
  //           <Row>
  //             <Col md={6}>
  //               <Form.Group className="mb-3">
  //                 <Form.Label>Email</Form.Label>
  //                 <Form.Control type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
  //               </Form.Group>
  //             </Col>
  //             <Col md={6}>
  //               <Form.Group className="mb-3">
  //                 <Form.Label>Phone</Form.Label>
  //                 <Form.Control type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
  //               </Form.Group>
  //             </Col>
  //           </Row>
  //           <Form.Group className="mb-3">
  //             <Form.Label>Address</Form.Label>
  //             <Form.Control type="text" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
  //           </Form.Group>
  //           <Row>
  //             <Col md={4}>
  //               <Form.Group className="mb-3">
  //                 <Form.Label>City</Form.Label>
  //                 <Form.Control type="text" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
  //               </Form.Group>
  //             </Col>
  //             <Col md={4}>
  //               <Form.Group className="mb-3">
  //                 <Form.Label>State</Form.Label>
  //                 <Form.Control type="text" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
  //               </Form.Group>
  //             </Col>
  //             <Col md={4}>
  //               <Form.Group className="mb-3">
  //                 <Form.Label>Zip Code</Form.Label>
  //                 <Form.Control type="text" value={formData.zipCode} onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })} />
  //               </Form.Group>
  //             </Col>
  //           </Row>
  //           <Form.Group className="mb-3">
  //             <Form.Label>Notes</Form.Label>
  //             <Form.Control as="textarea" rows={3} value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
  //           </Form.Group>
  //         </Modal.Body>
  //         <Modal.Footer>
  //           <Button variant="secondary" onClick={() => { setShowModal(false); setEditingCustomer(null); resetForm(); }}>
  //             Cancel
  //           </Button>
  //           <Button variant="primary" type="submit">
  //             {editingCustomer ? 'Update' : 'Create'}
  //           </Button>
  //         </Modal.Footer>
  //       </Form>
  //     </Modal>

  //     {/* Sales Modal */}
  //     <Modal show={showSalesModal} onHide={() => setShowSalesModal(false)} size="lg">
  //       <Modal.Header closeButton>
  //         <Modal.Title>Sales History - {selectedCustomer?.name}</Modal.Title>
  //       </Modal.Header>
  //       <Modal.Body>
  //         {selectedCustomer?.sales?.length > 0 ? (
  //           <Table bordered hover size="sm">
  //             <thead>
  //               <tr>
  //                 <th>#</th>
  //                 <th>Date</th>
  //                 <th>Amount (Rs.)</th>
  //                 <th>Staff ID</th>
  //               </tr>
  //             </thead>
  //             <tbody>
  //               {selectedCustomer.sales.map((sale, index) => (
  //                 <tr key={index}>
  //                   <td>{index + 1}</td>
  //                   <td>{new Date(sale.sale_date).toLocaleDateString()}</td>
  //                   <td>{parseFloat(sale.total_amount).toLocaleString()}</td>
  //                   <td>{sale.staff_id}</td>
  //                 </tr>
  //               ))}
  //             </tbody>
  //           </Table>
  //         ) : (
  //           <p>No sales found for this customer.</p>
  //         )}
  //       </Modal.Body>
  //     </Modal>
  //   </Container>
  // );
return (
  <Container className="py-4">
    {/* Header */}
    <Row className="mb-4">
      <Col>
        <Card className="shadow-sm border-0 rounded-4">
          <Card.Body className="p-4">
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3">
              <div>
                <h1 className="h3 fw-bold mb-1">👥 Customers</h1>
                <p className="text-muted mb-0">Manage your customer database with ease</p>
              </div>
              <Button
                variant="primary"
                onClick={() => setShowModal(true)}
                className="d-flex align-items-center gap-2 shadow-sm"
              >
                <PlusIcon style={{ width: 18, height: 18 }} />
                Add Customer
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>

    {/* Search */}
    <Row className="mb-4">
      <Col>
        <Card className="shadow-sm border-0 rounded-4">
          <Card.Body className="p-3">
            <InputGroup>
              <InputGroup.Text className="bg-light border-0">
                <MagnifyingGlassIcon style={{ width: 18, height: 18, color: "#6c757d" }} />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search customers..."
                className="border-0 shadow-none"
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

    {/* Customers Grid */}
    <Row>
      {customers.length > 0 ? (
        customers.map((customer) => (
          <Col md={6} lg={4} key={customer.id} className="mb-4">
            <Card
              className="h-100 border-0 shadow-sm rounded-4"
              style={{ transition: "transform 0.15s ease-in-out" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <Card.Body className="p-4">
                {/* Header */}
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
                      <UsersIcon style={{ width: 28, height: 28 }} className="text-primary" />
                    </div>
                    <div>
                      <h5 className="mb-1 fw-semibold">{customer.name}</h5>
                      <small className="text-muted">ID: {customer.id}</small>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="rounded-circle p-1"
                      onClick={() => handleEdit(customer)}
                    >
                      <PencilIcon style={{ width: 16, height: 16 }} />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      className="rounded-circle p-1"
                      onClick={() => handleDelete(customer.id)}
                    >
                      <TrashIcon style={{ width: 16, height: 16 }} />
                    </Button>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mb-3 text-muted small">
                  {customer.email && (
                    <div className="d-flex align-items-center mb-2">
                      <EnvelopeIcon style={{ width: 16, height: 16, marginRight: 8 }} /> {customer.email}
                    </div>
                  )}
                  {customer.phone && (
                    <div className="d-flex align-items-center mb-2">
                      <PhoneIcon style={{ width: 16, height: 16, marginRight: 8 }} /> {customer.phone}
                    </div>
                  )}
                  {customer.address && <p className="mb-1">{customer.address}</p>}
                </div>

                {/* Orders */}
                <div className="border-top pt-2 small text-muted">
                  <div className="d-flex justify-content-between">
                    <span>Orders: {customer.sales?.length || 0}</span>
                    <span>
                      Spent: Rs.{" "}
                      {customer.sales?.reduce((acc, s) => acc + parseFloat(s.total_amount), 0).toLocaleString()}
                    </span>
                  </div>
                  {customer.sales?.length > 0 && (
                    <>
                      <ul className="mt-2 list-unstyled">
                        {customer.sales.slice(0, 2).map((sale, idx) => (
                          <li key={idx}>
                            {new Date(sale.sale_date).toLocaleDateString()} - Rs.{" "}
                            {parseFloat(sale.total_amount).toLocaleString()}
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="mt-2 w-100"
                        onClick={() => handleShowSalesModal(customer)}
                      >
                        View Full Sales
                      </Button>
                    </>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))
      ) : (
        <Col>
          <Card className="text-center py-5 shadow-sm border-0 rounded-4">
            <Card.Body>
              <UsersIcon style={{ width: 50, height: 50 }} className="text-muted mx-auto mb-3" />
              <h5 className="fw-semibold">No customers</h5>
              <p className="text-muted">Get started by adding your first customer.</p>
              <Button variant="primary" onClick={() => setShowModal(true)} className="shadow-sm">
                Add Customer
              </Button>
            </Card.Body>
          </Card>
        </Col>
      )}
    </Row>

    {/* Customer Modal */}
    <Modal
      show={showModal}
      onHide={() => {
        setShowModal(false);
        setEditingCustomer(null);
        resetForm();
      }}
      size="lg"
      centered
    >
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold">
          {editingCustomer ? "Edit Customer" : "Add New Customer"}
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Name</Form.Label>
            <Form.Control
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </Form.Group>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Email</Form.Label>
                <Form.Control
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Phone</Form.Label>
                <Form.Control
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Address</Form.Label>
            <Form.Control
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </Form.Group>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">City</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">State</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Zip Code</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <Button
            variant="light"
            onClick={() => {
              setShowModal(false);
              setEditingCustomer(null);
              resetForm();
            }}
          >
            Cancel
          </Button>
          <Button variant="primary" type="submit">
            {editingCustomer ? "Update" : "Create"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>

    {/* Sales Modal */}
    <Modal show={showSalesModal} onHide={() => setShowSalesModal(false)} size="lg" centered>
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold">Sales History - {selectedCustomer?.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {selectedCustomer?.sales?.length > 0 ? (
          <div className="table-responsive">
            <Table bordered hover size="sm" className="align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Amount (Rs.)</th>
                  <th>Staff ID</th>
                </tr>
              </thead>
              <tbody>
                {selectedCustomer.sales.map((sale, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{new Date(sale.sale_date).toLocaleDateString()}</td>
                    <td>{parseFloat(sale.total_amount).toLocaleString()}</td>
                    <td>{sale.staff_id}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <p className="text-muted">No sales found for this customer.</p>
        )}
      </Modal.Body>
    </Modal>
  </Container>
);

};

export default Customers;
