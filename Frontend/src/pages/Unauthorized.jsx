import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ShieldExclamationIcon, HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const Unauthorized = () => {
  const { user } = useAuth();

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} className="text-center">
          <div className="mb-4">
            <div className="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" 
                 style={{ width: '100px', height: '100px' }}>
              <ShieldExclamationIcon style={{ width: '48px', height: '48px' }} className="text-danger" />
            </div>
            <h1 className="h2 fw-bold mb-3">Access Denied</h1>
            <p className="text-muted mb-4">
              You don't have permission to access this page. This area is restricted to administrators only.
            </p>
          </div>
          
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <Button 
              as={Link} 
              to={user?.role === 'admin' ? '/dashboard' : '/products'} 
              variant="primary" 
              size="lg"
            >
              <HomeIcon style={{ width: '20px', height: '20px', marginRight: '8px' }} />
              Go to {user?.role === 'admin' ? 'Dashboard' : 'Products'}
            </Button>
            
            <Button 
              variant="outline-secondary" 
              size="lg"
              onClick={() => window.history.back()}
            >
              <ArrowLeftIcon style={{ width: '20px', height: '20px', marginRight: '8px' }} />
              Go Back
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Unauthorized;
