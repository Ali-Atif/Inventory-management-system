import React, { useState } from 'react';
import { Navbar, Nav, Container, NavDropdown, Form, FormControl, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { searchAPI } from '../../services/api';
import { MagnifyingGlassIcon, UserIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

const NavigationBar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleGlobalSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      const response = await searchAPI.global(searchQuery);
      setSearchResults(response.data.data);
      setShowResults(true);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
    if (!e.target.value.trim()) {
      setShowResults(false);
      setSearchResults([]);
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold">
            <span className="text-primary">IMS</span> Inventory
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              {user && (
                <>
                  {isAdmin() && (
                    <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                  )}
                  <Nav.Link as={Link} to="/products">Products</Nav.Link>
                  <Nav.Link as={Link} to="/categories">Categories</Nav.Link>
                  <Nav.Link as={Link} to="/sales">Sales</Nav.Link>
                  {isAdmin() && (
                    <Nav.Link as={Link} to="/purchases">Purchases</Nav.Link>
                  )}
                  <Nav.Link as={Link} to="/customers">Customers</Nav.Link>
                  <Nav.Link as={Link} to="/suppliers">Suppliers</Nav.Link>
                  {isAdmin() && (
                    <Nav.Link as={Link} to="/staff">Staff</Nav.Link>
                  )}
                </>
              )}
            </Nav>

            {/* Global Search */}
            {user && (
              <Form className="d-flex me-3 position-relative" onSubmit={handleGlobalSearch}>
                <div className="position-relative">
                  <FormControl
                    type="search"
                    placeholder="Search..."
                    className="me-2"
                    value={searchQuery}
                    onChange={handleSearchInputChange}
                    style={{ paddingLeft: '35px', minWidth: '250px' }}
                  />
                  <MagnifyingGlassIcon 
                    className="position-absolute top-50 translate-middle-y ms-2" 
                    style={{ width: '20px', height: '20px', left: '5px', color: '#6c757d' }}
                  />
                  
                  {/* Search Results Dropdown */}
                  {showResults && searchResults.length > 0 && (
                    <div className="search-results">
                      {searchResults.slice(0, 5).map((result, index) => (
                        <div key={index} className="search-result-item">
                          <div className="fw-bold">{result.name || result.title}</div>
                          <small className="text-muted text-capitalize">{result.type}</small>
                        </div>
                      ))}
                      {searchResults.length > 5 && (
                        <div className="search-result-item text-center text-muted">
                          <small>And {searchResults.length - 5} more results...</small>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <Button variant="outline-light" type="submit">
                  <MagnifyingGlassIcon style={{ width: '16px', height: '16px' }} />
                </Button>
              </Form>
            )}

            <Nav>
              {user ? (
                <NavDropdown 
                  title={
                    <span>
                      <UserIcon style={{ width: '20px', height: '20px', marginRight: '5px' }} />
                      {user.name}
                    </span>
                  } 
                  id="user-dropdown"
                >
                  <NavDropdown.Item>
                    <UserIcon style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item>
                    <Cog6ToothIcon style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                    Settings
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <>
                  <Nav.Link as={Link} to="/login">Login</Nav.Link>
                  <Nav.Link as={Link} to="/register">Register</Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default NavigationBar;
