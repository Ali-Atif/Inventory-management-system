import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, InputGroup, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { searchAPI } from '../services/api';
import { 
  ChartBarIcon, 
  ShoppingBagIcon, 
  DocumentChartBarIcon,
  CurrencyDollarIcon,
  MagnifyingGlassIcon,
  StarIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const Home = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({});
  const [searching, setSearching] = useState(false);

  const handleGlobalSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearching(true);
    try {
      const response = await searchAPI.global(searchQuery);
      setSearchResults(response.data.data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setSearching(false);
    }
  };

  const features = [
    {
      icon: ShoppingBagIcon,
      title: 'Inventory Management',
      description: 'Track products, manage stock levels, and get low-stock alerts in real-time.'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Billing & Sales',
      description: 'Process sales, generate invoices, and track revenue with comprehensive reporting.'
    },
    {
      icon: ChartBarIcon,
      title: 'Dashboard Analytics',
      description: 'Get insights into your business with detailed analytics and performance metrics.'
    },
    {
      icon: DocumentChartBarIcon,
      title: 'Reporting',
      description: 'Generate detailed reports for sales, inventory, customers, and suppliers.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechCorp Solutions',
      rating: 5,
      text: 'This inventory system has transformed our business operations. The real-time tracking and analytics are game-changers.'
    },
    {
      name: 'Michael Chen',
      company: 'Retail Plus',
      rating: 5,
      text: 'User-friendly interface and powerful features. Our staff adapted quickly and productivity increased significantly.'
    },
    {
      name: 'Emily Rodriguez',
      company: 'Global Supplies Inc.',
      rating: 5,
      text: 'Excellent customer support and robust functionality. The reporting features help us make better business decisions.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col>
              <h1 className="display-3 fw-bold mb-4">
                Modern Inventory Management System
              </h1>
              <p className="lead mb-5">
                Streamline your business operations with our comprehensive inventory, billing, 
                and reporting solution designed for modern businesses.
              </p>
              
              {/* Global Search */}
              <Row className="justify-content-center mb-5">
                <Col md={12}>
                  <Form onSubmit={handleGlobalSearch}>
                    <InputGroup size="lg">
                      <InputGroup.Text>
                        <MagnifyingGlassIcon style={{ width: '20px', height: '20px' }} />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        placeholder="Search products, customers, suppliers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Button variant="primary" type="submit" disabled={searching}>
                        {searching ? 'Searching...' : 'Search'}
                      </Button>
                    </InputGroup>
                  </Form>
                </Col>
              </Row>

              {/* Search Results */}
              {(searchResults.customers?.length > 0 ||
  searchResults.suppliers?.length > 0 ||
  searchResults.products?.length > 0 ||
   searchResults.staff?.length > 0 ||
    searchResults.categories?.length > 0|| 
  searchResults.purchases?.length > 0) && (
  <Row className="justify-content-center mb-4">
    <Col md={12}>
      <Card>
        <Card.Body>
          <h5>Search Results</h5>
{/* Customers Table */}
{searchResults.customers && searchResults.customers.length > 0 && (
  <>
    <h6 className="mt-4 mb-3 text-uppercase text-muted">Customers</h6>
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Sales</th>
          </tr>
        </thead>
        <tbody>
          {searchResults.customers.map((customer) => (
            <tr key={customer.id}>
              <td className="fw-semibold">{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>{customer.address}</td>
              <td>
                {customer.sales && customer.sales.length > 0 ? (
                  <table className="table table-sm mb-0">
                    <thead>
                      <tr>
                        <th>Sale ID</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Items</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customer.sales.map((sale) => (
                        <tr key={sale.id}>
                          <td>#{sale.id}</td>
                          <td>{sale.sale_date ? new Date(sale.sale_date).toLocaleDateString() : 'N/A'}</td>
                          <td>{sale.total_amount}</td>
                          <td>
                            {sale.SaleItems && sale.SaleItems.length > 0 ? (
                              <ul className="mb-0 ps-3">
                                {sale.SaleItems.map(item => (
                                  <li key={item.id}>
                                    {item.product?.name || 'N/A'} (Qty: {item.quantity}, Price: {item.sell_price})
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-muted">No items</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <span className="text-muted">No sales</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)}

{/* Suppliers Table */}
{searchResults.suppliers && searchResults.suppliers.length > 0 && (
  <>
    <h6 className="mt-4 mb-3 text-uppercase text-muted">Suppliers</h6>
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Products</th>
            <th>Purchases</th>
          </tr>
        </thead>
        <tbody>
          {searchResults.suppliers.map((supplier) => (
            <tr key={supplier.id}>
              <td className="fw-semibold">{supplier.name}</td>
              <td>{supplier.email}</td>
              <td>{supplier.phone}</td>
              <td>{supplier.address}</td>
              <td>
                {supplier.Products && supplier.Products.length > 0 ? (
                  <ul className="mb-0 ps-3">
                    {supplier.Products.map(product => (
                      <li key={product.id}>
                        {product.name} (SKU: {product.sku}, Qty: {product.quantity})
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted">No products</span>
                )}
              </td>
              <td>
                {supplier.Purchases && supplier.Purchases.length > 0 ? (
                  <table className="table table-sm mb-0">
                    <thead>
                      <tr>
                        <th>Purchase ID</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Items</th>
                      </tr>
                    </thead>
                    <tbody>
                      {supplier.Purchases.map((purchase) => (
                        <tr key={purchase.id}>
                          <td>#{purchase.id}</td>
                          <td>{purchase.purchase_date ? new Date(purchase.purchase_date).toLocaleDateString() : 'N/A'}</td>
                          <td>{purchase.total_amount}</td>
                          <td>
                            {purchase.items && purchase.items.length > 0 ? (
                              <ul className="mb-0 ps-3">
                                {purchase.items.map(item => (
                                  <li key={item.id}>
                                    {item.product?.name || 'N/A'} (Qty: {item.quantity}, Price: {item.cost_price})
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-muted">No items</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <span className="text-muted">No purchases</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)}
{searchResults.products && searchResults.products.length > 0 && (
  <>
    <h6 className="mt-4 mb-3 text-uppercase text-muted">Products</h6>

    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Buy Price</th>
            <th>Sell Price</th>
            <th>Quantity</th>
            <th>Category ID</th>
            <th>Category Name</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {searchResults.products.slice(0, 3).map((product) => (
            <tr key={product.id}>
              <td className="fw-semibold">{product.name}</td>
              <td>{product.sku}</td>
              <td>{product.buy_price}</td>
              <td>{product.sell_price}</td>
              <td>{product.quantity}</td>
              <td>{product.category.id}</td>
              <td>{product.category.name}</td>
              <td>
                <span className="badge bg-secondary rounded-pill px-3 py-1">
                  Product
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)}
{searchResults.categories && searchResults.categories.length > 0 && (
  <>
    <h6 className="mt-4 mb-3 text-uppercase text-muted">Categories</h6>
    {searchResults.categories.map((category) => (
      <div key={category.id} className="mb-4">
        <h6 className="fw-bold">{category.name}</h6>
        <p className="text-muted">{category.description}</p>
        {category.Products && category.Products.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Barcode</th>
                  <th>Quantity</th>
                  <th>Buy Price</th>
                  <th>Sell Price</th>
                  <th>Expiry Date</th>
                  <th>Low Stock Threshold</th>
                  <th>Supplier</th>
                </tr>
              </thead>
              <tbody>
                {category.Products.map(product => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{product.barcode}</td>
                    <td>{product.quantity}</td>
                    <td>{product.buy_price}</td>
                    <td>{product.sell_price}</td>
                    <td>{product.expiry_date ? new Date(product.expiry_date).toLocaleDateString() : 'N/A'}</td>
                    <td>{product.low_stock_threshold}</td>
                    <td>{product.supplier?.name || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <span className="text-muted">No products in this category</span>
        )}
      </div>
    ))}
  </>
)}
{/* {searchResults.staff && searchResults.staff.length > 0 && (
  <>
    <h6 className="mt-4 mb-3 text-uppercase text-muted">Staff</h6>
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Purchases</th>
            <th>Sales</th>
          </tr>
        </thead>
        <tbody>
          {searchResults.staff.map((staff) => (
            <tr key={staff.id}>
              <td className="fw-semibold">{staff.name}</td>
              <td>{staff.email}</td>
              <td>{staff.role}</td>
              <td>
                {staff.purchases && staff.purchases.length > 0 ? (
                  <table className="table table-sm mb-0">
                    <thead>
                      <tr>
                        <th>Purchase ID</th>
                        <th>Supplier ID</th>
                        <th>Total Amount</th>
                        <th>Purchase Date</th>
                        <th>Items</th>
                      </tr>
                    </thead>
                    <tbody>
                      {staff.purchases.map((purchase) => (
                        <tr key={purchase.id}>
                          <td>#{purchase.id}</td>
                          <td>{purchase.supplier_id}</td>
                          <td>{purchase.total_amount}</td>
                          <td>{purchase.purchase_date ? new Date(purchase.purchase_date).toLocaleDateString() : 'N/A'}</td>
                          <td>
                            {purchase.items && purchase.items.length > 0 ? (
                              <ul className="mb-0 ps-3">
                                {purchase.items.map(item => (
                                  <li key={item.id}>
                                    {item.product?.name || 'N/A'} (Qty: {item.quantity}, Price: {item.cost_price})
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-muted">No items</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <span className="text-muted">No purchases</span>
                )}
              </td>
               <td>
                {staff.purchases && staff.purchases.length > 0 ? (
                  <table className="table table-sm mb-0">
                    <thead>
                      <tr>
                        <th>Purchase ID</th>
                        <th>Supplier ID</th>
                        <th>Total Amount</th>
                        <th>Purchase Date</th>
                        <th>Items</th>
                      </tr>
                    </thead>
                    <tbody>
                      {staff.sales.map((sale) => (
                        <tr key={purchase.id}>
                          <td>#{purchase.id}</td>
                          <td>{purchase.supplier_id}</td>
                          <td>{purchase.total_amount}</td>
                          <td>{purchase.purchase_date ? new Date(purchase.purchase_date).toLocaleDateString() : 'N/A'}</td>
                          <td>
                            {purchase.items && purchase.items.length > 0 ? (
                              <ul className="mb-0 ps-3">
                                {purchase.items.map(item => (
                                  <li key={item.id}>
                                    {item.product?.name || 'N/A'} (Qty: {item.quantity}, Price: {item.cost_price})
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-muted">No items</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <span className="text-muted">No Sales</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)} */}
{searchResults.staff && searchResults.staff.length > 0 && (
  <>
    <h6 className="mt-4 mb-3 text-uppercase text-muted">Staff</h6>
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            {searchResults.staff[0].role === 'admin' ? (
              <th>Purchases</th>
            ) : (
              <th>Sales</th>
            )}
          </tr>
        </thead>
        <tbody>
          {searchResults.staff.map((staff) => (
            <tr key={staff.id}>
              <td className="fw-semibold">{staff.name}</td>
              <td>{staff.email}</td>
              <td>{staff.role}</td>
              {staff.role === 'admin' ? (
                <td>
                  {staff.purchases && staff.purchases.length > 0 ? (
                    <table className="table table-sm mb-0">
                      <thead>
                        <tr>
                          <th>Purchase ID</th>
                          <th>Supplier ID</th>
                          <th>Total Amount</th>
                          <th>Purchase Date</th>
                          <th>Items</th>
                        </tr>
                      </thead>
                      <tbody>
                        {staff.purchases.map((purchase) => (
                          <tr key={purchase.id}>
                            <td>#{purchase.id}</td>
                            <td>{purchase.supplier_id}</td>
                            <td>{purchase.total_amount}</td>
                            <td>{purchase.purchase_date ? new Date(purchase.purchase_date).toLocaleDateString() : 'N/A'}</td>
                            <td>
                              {purchase.items && purchase.items.length > 0 ? (
                                <ul className="mb-0 ps-3">
                                  {purchase.items.map(item => (
                                    <li key={item.id}>
                                      {item.product?.name || 'N/A'} (Qty: {item.quantity}, Price: {item.cost_price})
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <span className="text-muted">No items</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <span className="text-muted">No purchases</span>
                  )}
                </td>
              ) : (
                <td>
                  {staff.Sales && staff.Sales.length > 0 ? (
                    <table className="table table-sm mb-0">
                      <thead>
                        <tr>
                          <th>Sale ID</th>
                          <th>Customer ID</th>
                          <th>Date</th>
                          <th>Amount</th>
                          <th>Items</th>
                        </tr>
                      </thead>
                      <tbody>
                        {staff.Sales.map((sale) => (
                          <tr key={sale.id}>
                            <td>#{sale.id}</td>
                            <td>{sale.customer_id}</td>
                            <td>{sale.sale_date ? new Date(sale.sale_date).toLocaleDateString() : 'N/A'}</td>
                            <td>{sale.total_amount}</td>
                            <td>
                              {sale.SaleItems && sale.SaleItems.length > 0 ? (
                                <ul className="mb-0 ps-3">
                                  {sale.SaleItems.map(item => (
                                    <li key={item.id}>
                                      {item.product?.name || 'N/A'} (Qty: {item.quantity}, Price: {item.sell_price})
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <span className="text-muted">No items</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <span className="text-muted">No sales</span>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)}
{searchResults.purchases && searchResults.purchases.length > 0 && (
  <>
    <h6 className="mt-4 mb-3 text-uppercase text-muted">Purchases</h6>
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Purchase ID</th>
            <th>Supplier</th>
            <th>Staff</th>
            <th>Total Amount</th>
            <th>Purchase Date</th>
            <th>Items</th>
          </tr>
        </thead>
        <tbody>
          {searchResults.purchases.map((purchase) => (
            <tr key={purchase.id}>
              <td>#{purchase.id}</td>
              <td>{purchase.supplier?.name || 'N/A'}</td>
              <td>{purchase.staff?.name || 'N/A'}</td>
              <td>{purchase.total_amount}</td>
              <td>{purchase.purchase_date ? new Date(purchase.purchase_date).toLocaleDateString() : 'N/A'}</td>
              <td>
                {purchase.items && purchase.items.length > 0 ? (
                  <ul className="mb-0 ps-3">
                    {purchase.items.map(item => (
                      <li key={item.id}>
                        {item.product?.name || 'N/A'} (Qty: {item.quantity}, Price: {item.cost_price})
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted">No items</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)}
          {/* You can add more sections for products, purchases, etc. if your API returns them */}

          {/* If no results */}
          {(!searchResults.customers?.length && !searchResults.suppliers?.length) && (
            <div className="text-muted text-center py-3">No results found.</div>
          )}
        </Card.Body>
      </Card>
    </Col>
  </Row>
)}

              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                {user ? (
                  <Button 
                    as={Link} 
                    to={user.role === 'admin' ? '/dashboard' : '/products'}
                    variant="light" 
                    size="lg"
                    className="d-flex align-items-center justify-content-center"
                  >
                    Go to {user.role === 'admin' ? 'Dashboard' : 'Products'}
                    <ArrowRightIcon style={{ width: '20px', height: '20px', marginLeft: '8px' }} />
                  </Button>
                ) : (
                  <>
                    <Button as={Link} to="/register" variant="light" size="lg">
                      Get Started
                    </Button>
                    <Button as={Link} to="/login" variant="outline-light" size="lg">
                      Sign In
                    </Button>
                  </>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-white">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold mb-3">Powerful Features for Your Business</h2>
              <p className="lead text-muted">
                Everything you need to manage your inventory, track sales, and grow your business efficiently.
              </p>
            </Col>
          </Row>

          <Row>
            {features.map((feature, index) => (
              <Col md={6} lg={3} key={index} className="mb-4">
                <Card className="h-100 text-center border-0 shadow-sm card-hover">
                  <Card.Body>
                    <div className="feature-icon">
                      <feature.icon style={{ width: '30px', height: '30px', color: '#007bff' }} />
                    </div>
                    <Card.Title>{feature.title}</Card.Title>
                    <Card.Text className="text-muted">{feature.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold mb-3">What Our Clients Say</h2>
              <p className="lead text-muted">
                Trusted by businesses worldwide for reliable inventory management.
              </p>
            </Col>
          </Row>

          <Row>
            {testimonials.map((testimonial, index) => (
              <Col md={4} key={index} className="mb-4">
                <Card className="testimonial-card">
                  <Card.Body>
                    <div className="star-rating mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <StarIcon key={i} style={{ width: '20px', height: '20px', fill: 'currentColor' }} />
                      ))}
                    </div>
                    <Card.Text className="fst-italic mb-4">"{testimonial.text}"</Card.Text>
                    <div className="border-top pt-3">
                      <h6 className="mb-0">{testimonial.name}</h6>
                      <small className="text-muted">{testimonial.company}</small>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white">
        <Container>
          <Row className="text-center">
            <Col>
              <h2 className="display-5 fw-bold mb-3">Ready to Transform Your Business?</h2>
              <p className="lead mb-4">
                Join thousands of businesses that trust our inventory management system 
                to streamline their operations and boost productivity.
              </p>
              {!user && (
                <Button as={Link} to="/register" variant="light" size="lg" className="d-inline-flex align-items-center">
                  Start Free Trial
                  <CheckCircleIcon style={{ width: '20px', height: '20px', marginLeft: '8px' }} />
                </Button>
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;
