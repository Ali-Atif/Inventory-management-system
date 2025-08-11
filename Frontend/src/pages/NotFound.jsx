import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const NotFound = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} className="text-center">
          <div className="mb-4">
            <h1 className="display-1 fw-bold text-muted">404</h1>
            <h2 className="fw-bold mb-3">Page Not Found</h2>
            <p className="text-muted mb-4">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>
          
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <Button as={Link} to="/" variant="primary" size="lg">
              <HomeIcon style={{ width: '20px', height: '20px', marginRight: '8px' }} />
              Go Home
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

export default NotFound;
