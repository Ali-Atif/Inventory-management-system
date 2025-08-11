import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, Badge, Spinner } from 'react-bootstrap';
import { staffAPI } from '../services/api';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  UserGroupIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'staff',
 
  });

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await staffAPI.getAll();
      setStaff(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch staff');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStaff) {
        const updateData = { ...formData };
        if (!updateData.password) {
          delete updateData.password; // Don't update password if empty
        }
        await staffAPI.update(editingStaff.id, updateData);
        toast.success('Staff updated successfully');
      } else {
        await staffAPI.create(formData);
        toast.success('Staff created successfully');
      }
      setShowModal(false);
      setEditingStaff(null);
      resetForm();
      fetchStaff();
    } catch (error) {
      toast.error(editingStaff ? 'Failed to update staff' : 'Failed to create staff');
    }
  };

  const handleEdit = (staffMember) => {
    setEditingStaff(staffMember);
    setFormData({
      name: staffMember.name,
      email: staffMember.email,
      password: '', // Don't pre-fill password
      role: staffMember.role,
      phone: staffMember.phone,
      department: staffMember.department,
      notes: staffMember.notes
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      try {
        await staffAPI.delete(id);
        toast.success('Staff deleted successfully');
        fetchStaff();
      } catch (error) {
        toast.error('Failed to delete staff');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'staff',
     
    });
  };

  const getRoleIcon = (role) => {
    return role === 'admin' ? ShieldCheckIcon : UserIcon;
  };

  const getRoleColor = (role) => {
    return role === 'admin' ? 'warning' : 'primary';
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
                  <h1 className="h3 mb-1">Staff Management</h1>
                  <p className="text-muted mb-0">Manage your team members and their access</p>
                </div>
                <Button variant="primary" onClick={() => setShowModal(true)} className="mt-3 mt-sm-0">
                  <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
                  Add Staff
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Staff Grid */}
      <Row>
        {staff.length > 0 ? (
          staff.map((staffMember) => {
            const RoleIcon = getRoleIcon(staffMember.role);
            return (
              <Col md={6} lg={4} key={staffMember.id} className="mb-4">
                <Card className="h-100 card-hover">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="d-flex align-items-center">
                        <div className="bg-secondary bg-opacity-10 p-2 rounded me-3">
                          <RoleIcon style={{ width: '24px', height: '24px' }} className="text-secondary" />
                        </div>
                        <div>
                          <h5 className="mb-1">{staffMember.name}</h5>
                          <small className="text-muted">ID: {staffMember.id}</small>
                        </div>
                      </div>
                      <div className="d-flex gap-1">
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => handleEdit(staffMember)}
                        >
                          <PencilIcon style={{ width: '14px', height: '14px' }} />
                        </Button>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => handleDelete(staffMember.id)}
                        >
                          <TrashIcon style={{ width: '14px', height: '14px' }} />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <Badge bg={getRoleColor(staffMember.role)} className="text-capitalize">
                          {staffMember.role}
                        </Badge>
                        <small className="text-muted">
                          {staffMember.status === 'active' ? '🟢 Active' : '🔴 Inactive'}
                        </small>
                      </div>
                      
                      {staffMember.email && (
                        <div className="d-flex align-items-center mb-2 small text-muted">
                          <EnvelopeIcon style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                          {staffMember.email}
                        </div>
                      )}
                      
                      {staffMember.department && (
                        <div className="small text-muted mb-2">
                          <strong>Department:</strong> {staffMember.department}
                        </div>
                      )}
                      
                      {staffMember.phone && (
                        <div className="small text-muted">
                          <strong>Phone:</strong> {staffMember.phone}
                        </div>
                      )}
                    </div>

                    <div className="border-top pt-3">
                      <div className="d-flex justify-content-between text-muted small">
                        <span>Last Login: {staffMember.lastLogin ? new Date(staffMember.lastLogin).toLocaleDateString() : 'Never'}</span>
                        <span>Joined: {new Date(staffMember.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })
        ) : (
          <Col>
            <Card className="text-center py-5">
              <Card.Body>
                <UserGroupIcon style={{ width: '48px', height: '48px' }} className="text-muted mx-auto mb-3" />
                <h5>No staff members</h5>
                <p className="text-muted">Get started by adding your first team member.</p>
                <Button variant="primary" onClick={() => setShowModal(true)}>
                  Add Staff
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )}
      </Row>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingStaff ? 'Edit Staff Member' : 'Add New Staff Member'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Password {editingStaff && '(leave blank to keep current)'}
              </Form.Label>
              <Form.Control
                type="password"
                required={!editingStaff}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Role</Form.Label>
                  <Form.Select
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="staff">Staff</option>
                    <option value="admin">Admin</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Department</Form.Label>
              <Form.Control
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => {
              setShowModal(false);
              setEditingStaff(null);
              resetForm();
            }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingStaff ? 'Update' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Staff;
