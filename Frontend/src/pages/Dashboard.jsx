// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Container, Row, Col, Card, Alert, Spinner, Badge } from 'react-bootstrap';
// import { dashboardAPI, productsAPI } from '../services/api';
// import { 
//   ChartBarIcon, 
//   ShoppingBagIcon, 
//   UsersIcon, 
//   CurrencyDollarIcon,
//   ExclamationTriangleIcon,
//   ArrowTrendingUpIcon,
//   ArrowTrendingDownIcon
// } from '@heroicons/react/24/outline';
// import toast from 'react-hot-toast';

// const Dashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [lowStockProducts, setLowStockProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchDashboardData();
//     fetchLowStockProducts();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const response = await dashboardAPI.getStats();
//       setStats(response.data);
//     } catch (error) {
//       toast.error('Failed to fetch dashboard data');
//       console.error('Dashboard error:', error);
//     }
//   };

//   const fetchLowStockProducts = async () => {
//     try {
//       const response = await productsAPI.getLowStock();
//       setLowStockProducts(response.data.data);
//     } catch (error) {
//       toast.error('Failed to fetch low stock alerts');
//       console.error('Low stock error:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <Container className="py-5">
//         <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
//           <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
//         </div>
//       </Container>
//     );
//   }

// const statCards = [
//   {
//     title: 'Total Products',
//     value: stats?.productCount || 0,
//     icon: ShoppingBagIcon,
//     color: 'primary',
//     change: 0,
//      path: '/products'
//   },
//   {
//     title: 'Total Sales Amount',
//     value: `$${stats?.totalSalesAmount || 0}`,
//     icon: CurrencyDollarIcon,
//     color: 'success',
//     change: 0,
//     path: '/sales'
//   },
//   {
//     title: 'Total Purchases Amount',
//     value: `$${stats?.totalPurchaseAmount || 0}`,
//     icon: CurrencyDollarIcon,
//     color: 'warning',
//     change: 0,
//      path: '/purchases'
//   },
//   {
//     title: 'Total Purchase Quantity',
//     value: stats?.totalPurchaseQty || 0,
//     icon: ShoppingBagIcon,
//     color: 'secondary',
//     change: 0,
//      path: '/purchases'
//   },
//   {
//     title: 'Total Sales Count',
//     value: stats?.saleCount || 0,
//     icon: ArrowTrendingUpIcon,
//     color: 'success',
//     change: 0,
//     path: '/sales'
//   },
//   {
//     title: 'Total Purchases Count',
//     value: stats?.purchaseCount || 0,
//     icon: ArrowTrendingDownIcon,
//     color: 'warning',
//     change: 0,
//      path: '/purchases'
//   },
//   {
//     title: 'Total Staff',
//     value: stats?.staffCount || 0,
//     icon: UsersIcon,
//     color: 'info',
//     change: 0,
//       path: '/staff'
//   },
//   {
//     title: 'Total Customers',
//     value: stats?.customerCount || 0,
//     icon: UsersIcon,
//     color: 'info',
//     change: 0,
//       path: '/customers'
//   },
//   {
//     title: 'Total Suppliers',
//     value: stats?.supplierCount || 0,
//     icon: UsersIcon,
//     color: 'dark',
//     change: 0,
//      path: '/suppliers'
//   },
//   {
//     title: 'Total Categories',
//     value: stats?.categoryCount || 0,
//     icon: ShoppingBagIcon,
//     color: 'primary',
//     change: 0,
//      path: '/categories'
//   },
//   {
//     title: 'Low Stock Items',
//     value: lowStockProducts.length,
//     icon: ExclamationTriangleIcon,
//     color: 'danger',
//     change: 0,
//      path: '/products'
//   }
// ];

//   return (
//     <Container className="py-4">
//       {/* Header */}
//       <Row className="mb-4">
//         <Col>
//           <Card>
//             <Card.Body>
//               <div className="d-flex align-items-center justify-content-between">
//                 <div>
//                   <h1 className="h3 mb-1">Dashboard</h1>
//                   <p className="text-muted mb-0">Welcome back! Here's what's happening with your business.</p>
//                 </div>
//                 <ChartBarIcon style={{ width: '40px', height: '40px', color: '#007bff' }} />
//               </div>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Stats Cards */}
//       <Row className="mb-4">
//         {statCards.map((stat, index) => (
//           <Col md={6} lg={3} key={index} className="mb-3">
//             <Card className="h-100">
//               <Card.Body>
//                 <div className="d-flex align-items-center">
//                   <div className={`bg-${stat.color} bg-opacity-10 p-3 rounded me-3`}>
//                     <stat.icon style={{ width: '24px', height: '24px' }} className={`text-${stat.color}`} />
//                   </div>
//                   <div className="flex-grow-1">
//                     <h6 className="text-muted mb-1">{stat.title}</h6>
//                     <div className="d-flex align-items-center">
//                       <h4 className="mb-0 me-2">{stat.value}</h4>
//                       {stat.change !== 0 && (
//                         <Badge bg={stat.change > 0 ? 'success' : 'danger'} className="d-flex align-items-center">
//                           {stat.change > 0 ? (
//                             <ArrowTrendingUpIcon style={{ width: '12px', height: '12px', marginRight: '2px' }} />
//                           ) : (
//                             <ArrowTrendingDownIcon style={{ width: '12px', height: '12px', marginRight: '2px' }} />
//                           )}
//                           {Math.abs(stat.change)}%
//                         </Badge>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </Card.Body>
//             </Card>
//           </Col>
//         ))}
//       </Row>

//       {/* Low Stock Alerts */}
//       {lowStockProducts.length > 0 && (
//         <Row className="mb-4">
//           <Col>
//             <Card>
//               <Card.Header className="d-flex align-items-center">
//                 <ExclamationTriangleIcon style={{ width: '20px', height: '20px' }} className="text-danger me-2" />
//                 <h5 className="mb-0">Low Stock Alerts</h5>
//               </Card.Header>
//               <Card.Body>
//                 {lowStockProducts.slice(0, 5).map((product, index) => (
//                   <Alert key={index} variant="warning" className="d-flex justify-content-between align-items-center mb-2">
//                     <div>
//                       <strong>{product.name}</strong>
//                       <br />
//                       <small>SKU: {product.sku}</small>
//                     </div>
//                     <div className="text-end">
//                       <Badge bg="danger">Stock: {product.quantity}</Badge>
//                       <br />
//                       <small className="text-muted">Min: {product.minStock}</small>
//                     </div>
//                   </Alert>
//                 ))}
//                 {lowStockProducts.length > 5 && (
//                   <p className="text-muted text-center mb-0">
//                     And {lowStockProducts.length - 5} more items need restocking...
//                   </p>
//                 )}
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       )}

//       {/* Recent Activity */}
//       <Row>
//         <Col lg={6} className="mb-4">
//           <Card className="h-100">
//             <Card.Header>
//               <h5 className="mb-0">Recent Sales</h5>
//             </Card.Header>
//             <Card.Body>
//               {stats?.recentSales?.length > 0 ? (
//                 <div>
//                   {stats.recentSales.map((sale, index) => (
//                     <div key={index} className="d-flex justify-content-between align-items-center py-2 border-bottom">
//                       <div>
//                         <strong>Sale #{sale.id}</strong>
//                         <br />
//                         <small className="text-muted">{sale.customer}</small>
//                       </div>
//                       <div className="text-end">
//                         <Badge bg="success">${sale.amount}</Badge>
//                         <br />
//                         <small className="text-muted">{sale.date}</small>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-muted text-center py-4 mb-0">No recent sales</p>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>

//         <Col lg={6} className="mb-4">
//           <Card className="h-100">
//             <Card.Header>
//               <h5 className="mb-0">Top Products</h5>
//             </Card.Header>
//             <Card.Body>
//               {stats?.topProducts?.length > 0 ? (
//                 <div>
//                   {stats.topProducts.map((product, index) => (
//                     <div key={index} className="d-flex justify-content-between align-items-center py-2 border-bottom">
//                       <div>
//                         <strong>{product.name}</strong>
//                         <br />
//                         <small className="text-muted">SKU: {product.sku}</small>
//                       </div>
//                       <div className="text-end">
//                         <Badge bg="primary">{product.sold} sold</Badge>
//                         <br />
//                         <small className="text-muted">${product.revenue}</small>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-muted text-center py-4 mb-0">No product data available</p>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Dashboard;



import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert, Spinner, Badge } from 'react-bootstrap';
import { dashboardAPI, productsAPI } from '../services/api';
import { 
  ChartBarIcon, 
  ShoppingBagIcon, 
  UsersIcon, 
  CurrencyDollarIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
    fetchLowStockProducts();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to fetch dashboard data');
      console.error('Dashboard error:', error);
    }
  };

  const fetchLowStockProducts = async () => {
    try {
      const response = await productsAPI.getLowStock();
      setLowStockProducts(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch low stock alerts');
      console.error('Low stock error:', error);
    } finally {
      setLoading(false);
    }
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

  const statCards = [
    { title: 'Total Products', value: stats?.productCount || 0, icon: ShoppingBagIcon, color: 'primary', change: 0, path: '/products' },
    { title: 'Total Sales Amount', value: `$${stats?.totalSalesAmount || 0}`, icon: CurrencyDollarIcon, color: 'success', change: 0, path: '/sales' },
    { title: 'Total Purchases Amount', value: `$${stats?.totalPurchaseAmount || 0}`, icon: CurrencyDollarIcon, color: 'warning', change: 0, path: '/purchases' },
    { title: 'Total Purchase Quantity', value: stats?.totalPurchaseQty || 0, icon: ShoppingBagIcon, color: 'secondary', change: 0, path: '/purchases' },
    { title: 'Total Sales Count', value: stats?.saleCount || 0, icon: ArrowTrendingUpIcon, color: 'success', change: 0, path: '/sales' },
    { title: 'Total Purchases Count', value: stats?.purchaseCount || 0, icon: ArrowTrendingDownIcon, color: 'warning', change: 0, path: '/purchases' },
    { title: 'Total Staff', value: stats?.staffCount || 0, icon: UsersIcon, color: 'info', change: 0, path: '/staff' },
    { title: 'Total Customers', value: stats?.customerCount || 0, icon: UsersIcon, color: 'info', change: 0, path: '/customers' },
    { title: 'Total Suppliers', value: stats?.supplierCount || 0, icon: UsersIcon, color: 'dark', change: 0, path: '/suppliers' },
    { title: 'Total Categories', value: stats?.categoryCount || 0, icon: ShoppingBagIcon, color: 'primary', change: 0, path: '/categories' },
    { title: 'Low Stock Items', value: lowStockProducts.length, icon: ExclamationTriangleIcon, color: 'danger', change: 0, path: '/products/low-stock' }
  ];

  return (
    <Container className="py-4">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h1 className="h3 mb-1">Dashboard</h1>
                  <p className="text-muted mb-0">Welcome back! Here's what's happening with your business.</p>
                </div>
                <ChartBarIcon style={{ width: '40px', height: '40px', color: '#007bff' }} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        {statCards.map((stat, index) => (
          <Col md={6} lg={3} key={index} className="mb-3">
            <Card 
              className="h-100"
              style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
              onClick={() => stat.path && navigate(stat.path)}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <Card.Body>
                <div className="d-flex align-items-center">
                  <div className={`bg-${stat.color} bg-opacity-10 p-3 rounded me-3`}>
                    <stat.icon style={{ width: '24px', height: '24px' }} className={`text-${stat.color}`} />
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="text-muted mb-1">{stat.title}</h6>
                    <div className="d-flex align-items-center">
                      <h4 className="mb-0 me-2">{stat.value}</h4>
                      {stat.change !== 0 && (
                        <Badge bg={stat.change > 0 ? 'success' : 'danger'} className="d-flex align-items-center">
                          {stat.change > 0 ? <ArrowTrendingUpIcon style={{ width: '12px', height: '12px', marginRight: '2px' }} /> : <ArrowTrendingDownIcon style={{ width: '12px', height: '12px', marginRight: '2px' }} />}
                          {Math.abs(stat.change)}%
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Low Stock Alerts */}
      {lowStockProducts.length > 0 && (
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header className="d-flex align-items-center">
                <ExclamationTriangleIcon style={{ width: '20px', height: '20px' }} className="text-danger me-2" />
                <h5 className="mb-0">Low Stock Alerts</h5>
              </Card.Header>
              <Card.Body>
                {lowStockProducts.slice(0, 5).map((product, index) => (
                  <Alert 
                    key={index} 
                    variant="warning" 
                    className="d-flex justify-content-between align-items-center mb-2"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    <div>
                      <strong>{product.name}</strong>
                      <br />
                      <small>SKU: {product.sku}</small>
                    </div>
                    <div className="text-end">
                      <Badge bg="danger">Stock: {product.quantity}</Badge>
                      <br />
                      <small className="text-muted">Min: {product.minStock}</small>
                    </div>
                  </Alert>
                ))}
                {lowStockProducts.length > 5 && (
                  <p className="text-muted text-center mb-0">
                    And {lowStockProducts.length - 5} more items need restocking...
                  </p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Recent Activity */}
      <Row>
        <Col lg={6} className="mb-4">
          <Card className="h-100">
            <Card.Header>
              <h5 className="mb-0">Recent Sales</h5>
            </Card.Header>
            <Card.Body>
              {stats?.recentSales?.length > 0 ? (
                <div>
                  {stats.recentSales.map((sale, index) => (
                    <div 
                      key={index} 
                      className="d-flex justify-content-between align-items-center py-2 border-bottom"
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/sales/${sale.id}`)}
                    >
                      <div>
                        <strong>Sale #{sale.id}</strong>
                        <br />
                        <small className="text-muted">{sale.customer}</small>
                      </div>
                      <div className="text-end">
                        <Badge bg="success">${sale.amount}</Badge>
                        <br />
                        <small className="text-muted">{sale.date}</small>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted text-center py-4 mb-0">No recent sales</p>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} className="mb-4">
          <Card className="h-100">
            <Card.Header>
              <h5 className="mb-0">Top Products</h5>
            </Card.Header>
            <Card.Body>
              {stats?.topProducts?.length > 0 ? (
                <div>
                  {stats.topProducts.map((product, index) => (
                    <div 
                      key={index} 
                      className="d-flex justify-content-between align-items-center py-2 border-bottom"
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/products/${product.id}`)}
                    >
                      <div>
                        <strong>{product.name}</strong>
                        <br />
                        <small className="text-muted">SKU: {product.sku}</small>
                      </div>
                      <div className="text-end">
                        <Badge bg="primary">{product.sold} sold</Badge>
                        <br />
                        <small className="text-muted">${product.revenue}</small>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted text-center py-4 mb-0">No product data available</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
