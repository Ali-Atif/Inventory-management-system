// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Table, Button, Modal, Form, Badge, Spinner } from 'react-bootstrap';
// import { salesAPI, productsAPI, customersAPI } from '../services/api';
// import { 
//   PlusIcon, 
//   CurrencyDollarIcon, 
//   PencilIcon, 
//   TrashIcon,
//   EyeIcon
// } from '@heroicons/react/24/outline';
// import toast from 'react-hot-toast';

// const staff_id=localStorage.getItem("staff_id")
// const Sales = () => {
//   const [sales, setSales] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [showViewModal, setShowViewModal] = useState(false);
//   const [editingSale, setEditingSale] = useState(null);
//   const [viewingSale, setViewingSale] = useState(null);
//   const [formData, setFormData] = useState({
//     customer_id: 0,
//     items: [{ productId: '', quantity: 1, price: 0 }],
//     totalAmount: 0,
//     paymentMethod: 'cash',
//     notes: '',
//     staff_id:staff_id
//   });

//   useEffect(() => {
//     fetchSales();
//     fetchProducts();
//     fetchCustomers();
//   }, []);

//   const fetchSales = async () => {
//     try {
//       const response = await salesAPI.getAll();
// setSales( response.data.data);    
// } catch (error) {
//       toast.error('Failed to fetch sales');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(()=>{
//     console.log("sales",sales);
//   },[fetchSales]);
//   const fetchProducts = async () => {
//     try {
//       const response = await productsAPI.getAll();
// setProducts(response.data.data);   
//  } catch (error) {
//       toast.error('Failed to fetch products');
//     }
//   };

//   const fetchCustomers = async () => {

//     try {
//       const response = await customersAPI.getAll();
// setCustomers(response.data.data)     } catch (error) {
//       toast.error('Failed to fetch customers');
//     }
//   };

//   const calculateTotal = (items) => {
//     return items.reduce((total, item) => total + (item.quantity * item.price), 0);
//   };

//   const handleItemChange = (index, field, value) => {
//     const newItems = [...formData.items];
//     newItems[index][field] = value;
    
//     if (field === 'productId') {
//       const product = products.find(p => p.id === value);
//       if (product) {
//         newItems[index].price = product.price;
//       }
//     }
    
//     const totalAmount = calculateTotal(newItems);
//     setFormData({
//       ...formData,
//       items: newItems,
//       totalAmount
//     });
//   };

//   const addItem = () => {
//     setFormData({
//       ...formData,
//       items: [...formData.items, { productId: '', quantity: 1, price: 0 }],
//     });
//   };

//   const removeItem = (index) => {
//     const newItems = formData.items.filter((_, i) => i !== index);
//     const totalAmount = calculateTotal(newItems);
//     setFormData({
//       ...formData,
//       items: newItems,
//       totalAmount
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingSale) {
//         await salesAPI.update(editingSale.id, formData);
//         toast.success('Sale updated successfully');
//       } else {
//         await salesAPI.create(formData);
//         toast.success('Sale created successfully');
//       }
//       setShowModal(false);
//       setEditingSale(null);
//       resetForm();
//       fetchSales();
//     } catch (error) {
//       toast.error(editingSale ? 'Failed to update sale' : 'Failed to create sale');
//     }
//   };

//   const handleEdit = (sale) => {
//     setEditingSale(sale);
//     setFormData({
//       customerId: sale.customerId,
//       items: sale.items || [{ productId: '', quantity: 1, price: 0 }],
//       totalAmount: sale.totalAmount,
//       paymentMethod: sale.paymentMethod,
//       notes: sale.notes
//     });
//     setShowModal(true);
//   };

//   const handleView = (sale) => {
//     setViewingSale(sale);
//     setShowViewModal(true);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this sale?')) {
//       try {
//         await salesAPI.delete(id);
//         toast.success('Sale deleted successfully');
//         fetchSales();
//       } catch (error) {
//         toast.error('Failed to delete sale');
//       }
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       customerId: '',
//       items: [{ productId: '', quantity: 1, price: 0 }],
//       totalAmount: 0,
//       paymentMethod: 'cash',
//       notes: ''
//     });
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

// //   return (
// //     <Container className="py-4">
// //       {/* Header */}
// //       <Row className="mb-4">
// //         <Col>
// //           <Card>
// //             <Card.Body>
// //               <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
// //                 <div>
// //                   <h1 className="h3 mb-1">Sales</h1>
// //                   <p className="text-muted mb-0">Manage your sales transactions</p>
// //                 </div>
// //                 <Button variant="primary" onClick={() => setShowModal(true)} className="mt-3 mt-sm-0">
// //                   <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
// //                   New Sale
// //                 </Button>
// //               </div>
// //             </Card.Body>
// //           </Card>
// //         </Col>
// //       </Row>

// //       {/* Sales Table */}
// //       <Row>
// //         <Col>
// //           <Card>
// //             <Card.Header>
// //               <h5 className="mb-0">Recent Sales ({sales.length})</h5>
// //             </Card.Header>
// //             <Card.Body className="p-0">
// //               <div className="table-responsive">
// //                 <Table striped hover className="mb-0">
// //                   <thead className="table-dark">
// //                     <tr>
// //                       <th>Sale ID</th>
// //                       <th>Customer</th>
// //                       <th>Amount</th>
// //                       <th>Payment Method</th>
// //                       <th>Date</th>
// //                       <th>Actions</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     <tbody>
// //   {sales.map((sale) => (
// //     <tr key={sale.id}>
// //       <td>#{sale.id}</td>
// //       <td>{sale.Customer?.name || 'N/A'}</td>
// //       <td>
// //         <Badge bg="success">${sale.total_amount}</Badge>
// //       </td>
// //       <td>
// //         <Badge bg="primary" className="text-capitalize">
// //           {sale.payment_method || 'N/A'}
// //         </Badge>
// //       </td>
// //       <td>{sale.sale_date ? new Date(sale.sale_date).toLocaleDateString() : 'N/A'}</td>
// //       <td>
// //         <div className="d-flex gap-1">
// //           <Button 
// //             variant="outline-success" 
// //             size="sm"
// //             onClick={() => handleView(sale)}
// //           >
// //             <EyeIcon style={{ width: '14px', height: '14px' }} />
// //           </Button>
// //           <Button 
// //             variant="outline-primary" 
// //             size="sm"
// //             onClick={() => handleEdit(sale)}
// //           >
// //             <PencilIcon style={{ width: '14px', height: '14px' }} />
// //           </Button>
// //           <Button 
// //             variant="outline-danger" 
// //             size="sm"
// //             onClick={() => handleDelete(sale.id)}
// //           >
// //             <TrashIcon style={{ width: '14px', height: '14px' }} />
// //           </Button>
// //         </div>
// //       </td>
// //     </tr>
// //   ))}
// // </tbody>
// //                   </tbody>
// //                 </Table>
// //               </div>
// //             </Card.Body>
// //           </Card>
// //         </Col>
// //       </Row>

// //       {/* Create/Edit Modal */}
// //       <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
// //         <Modal.Header closeButton>
// //           <Modal.Title>{editingSale ? 'Edit Sale' : 'New Sale'}</Modal.Title>
// //         </Modal.Header>
// //         <Form onSubmit={handleSubmit}>
// //           <Modal.Body>
// //             <Form.Group className="mb-3">
// //               <Form.Label>Customer</Form.Label>
// //               <Form.Select
// //                 required
// //                 value={formData.customerId}
// //                 onChange={(e) => setFormData({...formData, customerId: e.target.value})}
// //               >
// //                 <option value="">Select Customer</option>
// //                 {customers.map(customer => (
// //                   <option key={customer.id} value={customer.id}>
// //                     {customer.name}
// //                   </option>
// //                 ))}
// //               </Form.Select>
// //             </Form.Group>

// //             <div className="mb-3">
// //               <Form.Label>Items</Form.Label>
// //               {formData.items.map((item, index) => (
// //                 <Row key={index} className="mb-2">
// //                   <Col md={5}>
// //                     <Form.Select
// //                       required
// //                       value={item.productId}
// //                       onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
// //                     >
// //                       <option value="">Select Product</option>
// //                       {products.map(product => (
// //                         <option key={product.id} value={product.id}>
// //                           {product.name} - ${product.price}
// //                         </option>
// //                       ))}
// //                     </Form.Select>
// //                   </Col>
// //                   <Col md={2}>
// //                     <Form.Control
// //                       type="number"
// //                       min="1"
// //                       placeholder="Qty"
// //                       value={item.quantity}
// //                       onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))}
// //                     />
// //                   </Col>
// //                   <Col md={3}>
// //                     <Form.Control
// //                       type="number"
// //                       step="0.01"
// //                       placeholder="Price"
// //                       value={item.price}
// //                       onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value))}
// //                     />
// //                   </Col>
// //                   <Col md={2}>
// //                     {formData.items.length > 1 && (
// //                       <Button
// //                         variant="outline-danger"
// //                         size="sm"
// //                         onClick={() => removeItem(index)}
// //                       >
// //                         Remove
// //                       </Button>
// //                     )}
// //                   </Col>
// //                 </Row>
// //               ))}
// //               <Button
// //                 variant="outline-success"
// //                 size="sm"
// //                 onClick={addItem}
// //               >
// //                 Add Item
// //               </Button>
// //             </div>

// //             <Row>
// //               <Col md={6}>
// //                 <Form.Group className="mb-3">
// //                   <Form.Label>Payment Method</Form.Label>
// //                   <Form.Select
// //                     value={formData.paymentMethod}
// //                     onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
// //                   >
// //                     <option value="cash">Cash</option>
// //                     <option value="card">Card</option>
// //                     <option value="bank_transfer">Bank Transfer</option>
// //                     <option value="check">Check</option>
// //                   </Form.Select>
// //                 </Form.Group>
// //               </Col>
// //               <Col md={6}>
// //                 <Form.Group className="mb-3">
// //                   <Form.Label>Total Amount</Form.Label>
// //                   <Form.Control
// //                     type="number"
// //                     step="0.01"
// //                     readOnly
// //                     value={formData.totalAmount}
// //                     className="bg-light"
// //                   />
// //                 </Form.Group>
// //               </Col>
// //             </Row>

// //             <Form.Group className="mb-3">
// //               <Form.Label>Notes</Form.Label>
// //               <Form.Control
// //                 as="textarea"
// //                 rows={3}
// //                 value={formData.notes}
// //                 onChange={(e) => setFormData({...formData, notes: e.target.value})}
// //               />
// //             </Form.Group>
// //           </Modal.Body>
// //           <Modal.Footer>
// //             <Button variant="secondary" onClick={() => {
// //               setShowModal(false);
// //               setEditingSale(null);
// //               resetForm();
// //             }}>
// //               Cancel
// //             </Button>
// //             <Button variant="primary" type="submit">
// //               {editingSale ? 'Update' : 'Create'} Sale
// //             </Button>
// //           </Modal.Footer>
// //         </Form>
// //       </Modal>

// //       {/* View Modal */}
// //       <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
// //         <Modal.Header closeButton>
// //           <Modal.Title>Sale Details #{viewingSale?.id}</Modal.Title>
// //         </Modal.Header>
// //         <Modal.Body>
// //           {viewingSale && (
// //             <div>
// //               <p><strong>Customer:</strong> {customers.find(c => c.id === viewingSale.customerId)?.name || 'N/A'}</p>
// //               <p><strong>Total Amount:</strong> ${viewingSale.totalAmount}</p>
// //               <p><strong>Payment Method:</strong> {viewingSale.paymentMethod}</p>
// //               <p><strong>Date:</strong> {new Date(viewingSale.createdAt).toLocaleString()}</p>
// //               {viewingSale.notes && (
// //                 <p><strong>Notes:</strong> {viewingSale.notes}</p>
// //               )}
// //             </div>
// //           )}
// //         </Modal.Body>
// //         <Modal.Footer>
// //           <Button variant="secondary" onClick={() => setShowViewModal(false)}>
// //             Close
// //           </Button>
// //         </Modal.Footer>
// //       </Modal>
// //     </Container>
// //   );
// return (
//   <Container className="py-4">
//     {/* Header */}
//     <Row className="mb-4">
//       <Col>
//         <Card className="shadow-sm">
//           <Card.Body>
//             <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
//               <div>
//                 <h2 className="h4 mb-1">Sales</h2>
//                 <p className="text-muted mb-0">Manage your sales transactions with ease.</p>
//               </div>
//               <Button variant="primary" onClick={() => setShowModal(true)} className="mt-3 mt-sm-0">
//                 <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
//                 New Sale
//               </Button>
//             </div>
//           </Card.Body>
//         </Card>
//       </Col>
//     </Row>

//     {/* Sales Table */}
//     <Row>
//       <Col>
//         <Card className="shadow-sm">
//           <Card.Header className="bg-light">
//             <h5 className="mb-0">Recent Sales <Badge bg="secondary">{sales.length}</Badge></h5>
//           </Card.Header>
//           <Card.Body className="p-0">
//             <div className="table-responsive">
//            <Table striped hover responsive className="align-middle text-center">
//   <thead className="table-dark">
//     <tr>
//       <th>Sale ID</th>
//       <th>Customer</th>
//       <th>Staff</th>
//       <th>Total Amount</th>
//       <th>Sale Date</th>
//       <th>Items</th>
//       <th>Actions</th>
//     </tr>
//   </thead>
//   <tbody>
//     {sales.map((sale) => (
//       <tr key={sale.id}>
//         <td>#{sale.id}</td>
//         <td>{sale.Customer?.name || 'N/A'}</td>
//         <td>{sale.Staff?.name || 'N/A'}</td>
//         <td>
//           <Badge bg="success">
//             ${parseFloat(sale.total_amount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
//           </Badge>
//         </td>
//         <td>{sale.sale_date ? new Date(sale.sale_date).toLocaleDateString() : 'N/A'}</td>
//         <td>
//           {sale.SaleItems.length > 0 ? (
//             <ul className="text-start mb-0 ps-3">
//               {sale.SaleItems.map((item) => (
//                 <li key={item.id}>
//                   {item.product?.name} x{item.quantity} @ ${parseFloat(item.sell_price).toFixed(2)} = ${parseFloat(item.total_price).toFixed(2)}
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <span className="text-muted">No items</span>
//           )}
//         </td>
//         <td>
//           <div className="d-flex justify-content-center gap-2">
//             <Button variant="outline-success" size="sm" onClick={() => handleView(sale)}>
//               <EyeIcon style={{ width: '16px', height: '16px' }} />
//             </Button>
//             <Button variant="outline-primary" size="sm" onClick={() => handleEdit(sale)}>
//               <PencilIcon style={{ width: '16px', height: '16px' }} />
//             </Button>
//             <Button variant="outline-danger" size="sm" onClick={() => handleDelete(sale.id)}>
//               <TrashIcon style={{ width: '16px', height: '16px' }} />
//             </Button>
//           </div>
//         </td>
//       </tr>
//     ))}
//   </tbody>
// </Table>

//             </div>
//           </Card.Body>
//         </Card>
//       </Col>
//     </Row>

//     {/* Modal UIs are already well structured in your code. Add this class to Form.Label to standardize font size: */}
//     {/* <Form.Label className="fw-semibold">Label</Form.Label> */}
//  {/* Create/Edit Modal */}
// <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
//   <Modal.Header closeButton>
//     <Modal.Title>{editingSale ? 'Edit Sale' : 'New Sale'}</Modal.Title>
//   </Modal.Header>
//   <Form onSubmit={handleSubmit}>
//     <Modal.Body>
//       {/* Customer */}
//       <Form.Group className="mb-3">
//         <Form.Label>Customer</Form.Label>
//         <Form.Select
//           required
//           value={formData.customerId}
//           onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
//         >
//           <option value="">Select Customer</option>
//           {customers.map(customer => (
//             <option key={customer.id} value={customer.id}>
//               {customer.name}
//             </option>
//           ))}
//         </Form.Select>
//       </Form.Group>

//       {/* Staff */}
//       {/* <Form.Group className="mb-3">
//         <Form.Label>Staff</Form.Label>
//         <Form.Select
//           required
//           value={formData.staffId}
//           onChange={(e) => setFormData({ ...formData, staffId: e.target.value })}
//         >
//           <option value="">Select Staff</option>
//           {staffList.map(staff => (
//             <option key={staff.id} value={staff.id}>
//               {staff.name}
//             </option>
//           ))}
//         </Form.Select>
//       </Form.Group> */}

//       {/* Sale Date */}
//       <Form.Group className="mb-3">
//         <Form.Label>Sale Date</Form.Label>
//         <Form.Control
//           type="date"
//           required
//           value={formData.sale_date}
//           onChange={(e) => setFormData({ ...formData, sale_date: e.target.value })}
//         />
//       </Form.Group>

//       {/* Items */}
//       <div className="mb-3">
//         <Form.Label>Items</Form.Label>
//         {formData.items.map((item, index) => (
//           <Row key={index} className="mb-2">
//             <Col md={5}>
//               <Form.Select
//                 required
//                 value={item.productId}
//                 onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
//               >
//                 <option value="">Select Product</option>
//                 {products.map(product => (
//                   <option key={product.id} value={product.id}>
//                     {product.name} - ${product.price}
//                   </option>
//                 ))}
//               </Form.Select>
//             </Col>
//             <Col md={2}>
//               <Form.Control
//                 type="number"
//                 min="1"
//                 placeholder="Qty"
//                 value={item.quantity}
//                 onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))}
//               />
//             </Col>
//             <Col md={3}>
//               <Form.Control
//                 type="number"
//                 step="0.01"
//                 placeholder="Price"
//                 value={item.price}
//                 onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value))}
//               />
//             </Col>
//             <Col md={2}>
//               {formData.items.length > 1 && (
//                 <Button
//                   variant="outline-danger"
//                   size="sm"
//                   onClick={() => removeItem(index)}
//                 >
//                   Remove
//                 </Button>
//               )}
//             </Col>
//           </Row>
//         ))}
//         <Button variant="outline-success" size="sm" onClick={addItem}>
//           Add Item
//         </Button>
//       </div>

//       {/* Payment Method and Total Amount */}
//       <Row>
//         <Col md={6}>
//           <Form.Group className="mb-3">
//             <Form.Label>Payment Method</Form.Label>
//             <Form.Select
//               value={formData.paymentMethod}
//               onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
//             >
//               <option value="cash">Cash</option>
//               <option value="card">Card</option>
//               <option value="bank_transfer">Bank Transfer</option>
//               <option value="check">Check</option>
//             </Form.Select>
//           </Form.Group>
//         </Col>
//         <Col md={6}>
//           <Form.Group className="mb-3">
//             <Form.Label>Total Amount</Form.Label>
//             <Form.Control
//               type="number"
//               step="0.01"
//               readOnly
//               required
//               value={formData.totalAmount}
//               className="bg-light"
//             />
//           </Form.Group>
//         </Col>
//       </Row>

//       {/* Notes */}
//       <Form.Group className="mb-3">
//         <Form.Label>Notes</Form.Label>
//         <Form.Control
//           as="textarea"
//           rows={3}
//           value={formData.notes}
//           onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//         />
//       </Form.Group>
//     </Modal.Body>

//     <Modal.Footer>
//       <Button
//         variant="secondary"
//         onClick={() => {
//           setShowModal(false);
//           setEditingSale(null);
//           resetForm();
//         }}
//       >
//         Cancel
//       </Button>
//       <Button variant="primary" type="submit">
//         {editingSale ? 'Update' : 'Create'} Sale
//       </Button>
//     </Modal.Footer>
//   </Form>
// </Modal>

// <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
//   <Modal.Header closeButton>
//     <Modal.Title>Sale Details #{viewingSale?.id}</Modal.Title>
//   </Modal.Header>
//   <Modal.Body>
//     {viewingSale && (
//       <div>
//         <p><strong>Customer:</strong> {customers.find(c => c.id === viewingSale.customerId)?.name || 'N/A'}</p>
//         <p><strong>Sale Date:</strong> {new Date(viewingSale.saleDate).toLocaleDateString()}</p>
//         <p><strong>Total Amount:</strong> ${parseFloat(viewingSale.totalAmount).toFixed(2)}</p>
//         <p><strong>Payment Method:</strong> {viewingSale.paymentMethod}</p>
//         {viewingSale.notes && (
//           <p><strong>Notes:</strong> {viewingSale.notes}</p>
//         )}
//       </div>
//     )}
//   </Modal.Body>
//   <Modal.Footer>
//     <Button variant="secondary" onClick={() => setShowViewModal(false)}>
//       Close
//     </Button>
//   </Modal.Footer>
// </Modal>




//   </Container>
// );

// };

// export default Sales;

// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Table, Button, Modal, Form, Badge, Spinner } from 'react-bootstrap';
// import { salesAPI, productsAPI, customersAPI } from '../services/api';
// import { PlusIcon, EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
// import toast from 'react-hot-toast';



// const Sales = () => {
//   const [sales, setSales] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [showViewModal, setShowViewModal] = useState(false);
//   const [editingSale, setEditingSale] = useState(null);
//   const [viewingSale, setViewingSale] = useState(null);
// const staff_id = localStorage.getItem("staff_id");
//   const [formData, setFormData] = useState({
//     customer_id: '',
//     sale_date: '',
//     items: [{ productId: '', quantity: 1, price: 0 }],
//     total_amount: 0,
//     staff_id: staff_id,
//     paymentMethod: 'cash',
//     notes: ''
//   });

//   useEffect(() => {
//     fetchSales();
//     fetchProducts();
//     fetchCustomers();
//   }, []);

//   const fetchSales = async () => {
//     try {
//       const response = await salesAPI.getAll();
//       setSales(response.data.data);
//     } catch (error) {
//       toast.error('Failed to fetch sales');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchProducts = async () => {
//     try {
//       const response = await productsAPI.getAll();
//       setProducts(response.data.data);
//     } catch (error) {
//       toast.error('Failed to fetch products');
//     }
//   };

//   const fetchCustomers = async () => {
//     try {
//       const response = await customersAPI.getAll();
//       setCustomers(response.data.data);
//     } catch (error) {
//       toast.error('Failed to fetch customers');
//     }
//   };

//  const calculateTotal = (items) => {
//   return items.reduce((total, item) => {
//     return total + (parseFloat(item.price) * parseInt(item.quantity));
//   }, 0);
// };


//   const handleItemChange = (index, field, value) => {
//   const newItems = [...formData.items];
//   newItems[index][field] = value;

//   if (field === 'productId') {
//     const product = products.find(p => p.id === parseInt(value));
//     if (product) {
//       newItems[index].price = parseFloat(product.price);
//     }
//   }

//   const total_amount = calculateTotal(newItems);

//   setFormData({
//     ...formData,
//     items: newItems,
//     total_amount
//   });
// };

//   const addItem = () => {
//     setFormData({
//       ...formData,
//       items: [...formData.items, { productId: '', quantity: 1, price: 0 }]
//     });
//   };

//   const removeItem = (index) => {
//     const newItems = formData.items.filter((_, i) => i !== index);
//     const total_amount = calculateTotal(newItems);
//     setFormData({ ...formData, items: newItems, total_amount });
//   };

//   const resetForm = () => {
//     setFormData({
//       customer_id: '',
//       staff_id: staff_id,
//       sale_date: '',
//       items: [{ productId: '', quantity: 1, price: 0 }],
//       total_amount: 0,
//       paymentMethod: 'cash',
//       notes: ''
//     });
//   };

//  const handleSubmit = async (e) => {
//   e.preventDefault();

//   const mappedItem = formData.items.map(item => {
//   const quantity = parseInt(item.quantity);
//   const sell_price = parseFloat(item.price);
//   return {
//     product_id: parseInt(item.productId),
//     quantity,
//     sell_price,
//     total_price: quantity * sell_price  // ✅ Add total_price
//   };
// });
// const payload = {
//     customer_id: parseInt(formData.customer_id),
//     staff_id: parseInt(formData.staff_id),
//     sale_date: formData.sale_date,
//     total_amount: parseFloat(formData.total_amount),
//     payment_method: formData.paymentMethod,
//     notes: formData.notes,
//     item: mappedItem  // ✅ Key is "item", not "items"
//   };

//   try {
//     if (editingSale) {
//       await salesAPI.update(editingSale.id, payload);
//       toast.success('Sale updated successfully');
//     } else {
//       await salesAPI.create(payload);
//       toast.success('Sale created successfully');
//     }
//     setShowModal(false);
//     setEditingSale(null);
//     resetForm();
//     fetchSales();
//   } catch (error) {
//     toast.error(editingSale ? 'Failed to update sale' : 'Failed to create sale');
//     console.error("API Error:", error);
//   }
// };

//   const handleEdit = (sale) => {
//     setEditingSale(sale);
//     setFormData({
//       customer_id: sale.customer_id,
//       staff_id: sale.staff_id,
//       sale_date: sale.sale_date,
//       total_amount: sale.total_amount,
//       paymentMethod: sale.payment_method,
//       notes: sale.notes || '',
//       items: sale.SaleItems.map(item => ({
//         productId: item.product_id,
//         quantity: item.quantity,
//         price: item.sell_price
//       }))
//     });
//     setShowModal(true);
//   };

//   const handleView = (sale) => {
//     setViewingSale(sale);
//     setShowViewModal(true);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this sale?')) {
//       try {
//         await salesAPI.delete(id);
//         toast.success('Sale deleted');
//         fetchSales();
//       } catch (error) {
//         toast.error('Failed to delete sale');
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <Container className="py-5">
//         <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
//           <Spinner animation="border" variant="primary" />
//         </div>
//       </Container>
//     );
//   }

//   return (
//     <Container className="py-4">
//       {/* Header */}
//       <Row className="mb-4">
//         <Col>
//           <Card>
//             <Card.Body className="d-flex justify-content-between align-items-center">
//               <div>
//                 <h4 className="mb-0">Sales</h4>
//                 <p className="text-muted">Manage your sales</p>
//               </div>
//               <Button variant="primary" onClick={() => setShowModal(true)}>
//                 <PlusIcon style={{ width: 18, marginRight: 4 }} />
//                 New Sale
//               </Button>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Sales Table */}
//       <Row>
//         <Col>
//           <Card>
//             <Card.Header className="bg-light">
//               <h5 className="mb-0">Recent Sales <Badge bg="secondary">{sales.length}</Badge></h5>
//             </Card.Header>
//             <Card.Body className="p-0">
//               <Table striped hover responsive className="align-middle text-center">
//                 <thead className="table-dark">
//                   <tr>
//                     <th>ID</th>
//                     <th>Customer</th>
//                     <th>Staff</th>
//                     <th>Amount</th>
//                     <th>Date</th>
//                     <th>Items</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {sales.map((sale) => (
//                     <tr key={sale.id}>
//                       <td>#{sale.id}</td>
//                       <td>{sale.Customer?.name || 'N/A'}</td>
//                       <td>{sale.Staff?.name || 'N/A'}</td>
//                       <td><Badge bg="success">${parseFloat(sale.total_amount).toFixed(2)}</Badge></td>
//                       <td>{new Date(sale.sale_date).toLocaleDateString()}</td>
//                       <td>
//                         <ul className="text-start ps-3 mb-0">
//                           {sale.SaleItems.map(item => (
//                             <li key={item.id}>
//                               {item.product?.name} ×{item.quantity} @ ${item.sell_price}
//                             </li>
//                           ))}
//                         </ul>
//                       </td>
//                       <td>
//                         <div className="d-flex gap-1 justify-content-center">
//                           <Button size="sm" variant="outline-success" onClick={() => handleView(sale)}><EyeIcon style={{ width: 16 }} /></Button>
//                           <Button size="sm" variant="outline-primary" onClick={() => handleEdit(sale)}><PencilIcon style={{ width: 16 }} /></Button>
//                           <Button size="sm" variant="outline-danger" onClick={() => handleDelete(sale.id)}><TrashIcon style={{ width: 16 }} /></Button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </Table>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Create/Edit Modal */}
//       <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>{editingSale ? 'Edit Sale' : 'New Sale'}</Modal.Title>
//         </Modal.Header>
//         <Form onSubmit={handleSubmit}>
//           <Modal.Body>
//             <Form.Group className="mb-3">
//               <Form.Label>Customer</Form.Label>
//               <Form.Select
//                 required
//                 value={formData.customer_id}
//                 onChange={(e) => setFormData({ ...formData, customer_id: e.target.value })}
//               >
//                 <option value="">Select Customer</option>
//                 {customers.map(customer => (
//                   <option key={customer.id} value={customer.id}>{customer.name}</option>
//                 ))}
//               </Form.Select>
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Sale Date</Form.Label>
//               <Form.Control
//                 type="date"
//                 required
//                 value={formData.sale_date}
//                 onChange={(e) => setFormData({ ...formData, sale_date: e.target.value })}
//               />
//             </Form.Group>

//             <Form.Label>Items</Form.Label>
//             {formData.items.map((item, index) => (
//               <Row key={index} className="mb-2">
//                 <Col md={5}>
//                   <Form.Select
//                     required
//                     value={item.productId}
//                     onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
//                   >
//                     <option value="">Select Product</option>
//                     {products.map(product => (
//                       <option key={product.id} value={product.id}>
//                         {product.name} - ${product.price}
//                       </option>
//                     ))}
//                   </Form.Select>
//                 </Col>
//                 <Col md={2}>
//                   <Form.Control
//                     type="number"
//                     min="1"
//                     value={item.quantity}
//                     onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))}
//                   />
//                 </Col>
//                 <Col md={3}>
//                   <Form.Control
//                     type="number"
//                     step="0.01"
//                     value={item.price}
//                     onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value))}
//                   />
//                 </Col>
//                 <Col md={2}>
//                   {formData.items.length > 1 && (
//                     <Button variant="outline-danger" size="sm" onClick={() => removeItem(index)}>Remove</Button>
//                   )}
//                 </Col>
//               </Row>
//             ))}
//             <Button variant="outline-success" size="sm" onClick={addItem}>Add Item</Button>

//             <Row className="mt-3">
//               <Col md={6}>
//                 <Form.Group>
//                   <Form.Label>Payment Method</Form.Label>
//                   <Form.Select
//                     value={formData.paymentMethod}
//                     onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
//                   >
//                     <option value="cash">Cash</option>
//                     <option value="card">Card</option>
//                     <option value="bank_transfer">Bank Transfer</option>
//                     <option value="check">Check</option>
//                   </Form.Select>
//                 </Form.Group>
//               </Col>
//               <Col md={6}>
//                 <Form.Group>
//                   <Form.Label>Total Amount</Form.Label>
//                   <Form.Control
//                     type="number"
//                     readOnly
//                     value={formData.total_amount}
//                     className="bg-light"
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>

//             <Form.Group className="mt-3">
//               <Form.Label>Notes</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={3}
//                 value={formData.notes}
//                 onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//               />
//             </Form.Group>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => { setShowModal(false); setEditingSale(null); resetForm(); }}>
//               Cancel
//             </Button>
//             <Button variant="primary" type="submit">
//               {editingSale ? 'Update' : 'Create'} Sale
//             </Button>
//           </Modal.Footer>
//         </Form>
//       </Modal>

//       {/* View Modal */}
//       <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Sale Details #{viewingSale?.id}</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {viewingSale && (
//             <>
//               <p><strong>Customer:</strong> {viewingSale.Customer?.name || 'N/A'}</p>
//               <p><strong>Date:</strong> {new Date(viewingSale.sale_date).toLocaleString()}</p>
//               <p><strong>Amount:</strong> ${parseFloat(viewingSale.total_amount).toFixed(2)}</p>
//               <p><strong>Payment:</strong> {viewingSale.payment_method}</p>
//               {viewingSale.notes && <p><strong>Notes:</strong> {viewingSale.notes}</p>}
//             </>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowViewModal(false)}>Close</Button>
//         </Modal.Footer>
//       </Modal>
//     </Container>
//   );
// };

// export default Sales;

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Modal, Form, Badge, Spinner } from 'react-bootstrap';
import { salesAPI, productsAPI, customersAPI } from '../services/api';
import { PlusIcon, EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingSale, setEditingSale] = useState(null);
  const [viewingSale, setViewingSale] = useState(null);
  const staff_id = localStorage.getItem("staff_id");

  const emptyItem = { productId: '', quantity: '1', price: 0 };

  const [formData, setFormData] = useState({
    customer_id: '',
    sale_date: '',
    items: [{ ...emptyItem }],
    total_amount: 0,
    staff_id: staff_id,
    paymentMethod: 'cash',
    notes: ''
  });

  useEffect(() => {
    fetchSales();
    fetchProducts();
    fetchCustomers();
  }, []);

  const fetchSales = async () => {
    try {
      const response = await salesAPI.getAll();
      setSales(response.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch sales');
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch products');
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await customersAPI.getAll();
      setCustomers(response.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch customers');
    }
  };

  // safe total calculation
  const calculateTotal = (items) => {
    return items.reduce((total, item) => {
      const price = Number(item.price) || 0;
      const qty = Number(item.quantity) || 0;
      return total + (price * qty);
    }, 0);
  };

  // handle product select & quantity edit
  const handleItemChange = (index, field, rawValue) => {
    const newItems = formData.items.map((it) => ({ ...it }));
    // keep raw string while editing inputs
    if (field === 'quantity') {
      // allow empty while typing, otherwise keep digits only
      const digitsOnly = rawValue === '' ? '' : rawValue.replace(/[^\d]/g, '');
      newItems[index].quantity = digitsOnly === '' ? '' : String(Number(digitsOnly));
    } else {
      newItems[index][field] = rawValue;
    }

    if (field === 'productId') {
      // products may have numeric id; compare as strings
      const product = products.find(p => String(p.id) === String(rawValue));
      const priceVal = product
        ? (Number(product.sell_price ?? product.price ?? product.sellPrice ?? 0))
        : 0;
      newItems[index].price = priceVal;
      // if quantity was empty or missing, ensure it has minimum 1
      if (!newItems[index].quantity) newItems[index].quantity = '1';
    }

    // recalc total
    const total_amount = calculateTotal(newItems);
    setFormData(prev => ({ ...prev, items: newItems, total_amount }));
    // small debug log (remove if ok)
    console.debug('handleItemChange =>', { index, field, rawValue, newItems, total_amount });
  };

  const addItem = () => {
    setFormData(prev => {
      const newItems = [...prev.items, { ...emptyItem }];
      return { ...prev, items: newItems, total_amount: calculateTotal(newItems) };
    });
  };

  const removeItem = (index) => {
    setFormData(prev => {
      const newItems = prev.items.filter((_, i) => i !== index);
      return { ...prev, items: newItems, total_amount: calculateTotal(newItems) };
    });
  };

  const resetForm = () => {
    setFormData({
      customer_id: '',
      staff_id: staff_id,
      sale_date: '',
      items: [{ ...emptyItem }],
      total_amount: 0,
      paymentMethod: 'cash',
      notes: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation
    if (!formData.customer_id) {
      toast.error('Please select a customer');
      return;
    }
    if (!formData.sale_date) {
      toast.error('Please select sale date');
      return;
    }

    // map items; filter out empty product rows
    const mappedItem = formData.items
      .filter(it => it.productId) // skip empty product rows
      .map(item => {
        const quantity = Number(item.quantity) || 0;
        const sell_price = Number(item.price) || 0;
        return {
          product_id: parseInt(item.productId),
          quantity,
          sell_price,
          total_price: quantity * sell_price
        };
      });

    const payload = {
      customer_id: parseInt(formData.customer_id),
      staff_id: parseInt(formData.staff_id),
      sale_date: formData.sale_date,
      total_amount: Number(formData.total_amount) || 0,
      payment_method: formData.paymentMethod,
      notes: formData.notes,
      item: mappedItem
    };

    try {
      if (editingSale) {
        await salesAPI.update(editingSale.id, payload);
        toast.success('Sale updated successfully');
      } else {
        await salesAPI.create(payload);
        toast.success('Sale created successfully');
      }
      setShowModal(false);
      setEditingSale(null);
      resetForm();
      fetchSales();
    } catch (err) {
      console.error('Sales API error:', err);
      toast.error(editingSale ? 'Failed to update sale' : 'Failed to create sale');
    }
  };

  const handleEdit = (sale) => {
    // normalize sale items so select binding works (use strings for productId, quantity as string)
    const normalizedItems = (sale.SaleItems || []).map(item => ({
      productId: String(item.product_id),
      quantity: String(item.quantity),
      price: Number(item.sell_price) || 0
    }));
    setEditingSale(sale);
    setFormData({
      customer_id: String(sale.customer_id),
      staff_id: String(sale.staff_id),
      sale_date: sale.sale_date ? sale.sale_date.split('T')[0] : '',
      total_amount: Number(sale.total_amount) || calculateTotal(normalizedItems),
      paymentMethod: sale.payment_method || 'cash',
      notes: sale.notes || '',
      items: normalizedItems.length ? normalizedItems : [{ ...emptyItem }]
    });
    setShowModal(true);
  };

  const handleView = (sale) => {
    setViewingSale(sale);
    setShowViewModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this sale?')) return;
    try {
      await salesAPI.delete(id);
      toast.success('Sale deleted');
      fetchSales();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete sale');
    }
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <Spinner animation="border" variant="primary" />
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
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <h4 className="mb-0">Sales</h4>
                <p className="text-muted">Manage your sales</p>
              </div>
              <Button variant="primary" onClick={() => { resetForm(); setShowModal(true); }}>
                <PlusIcon style={{ width: 18, marginRight: 4 }} />
                New Sale
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Sales Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header className="bg-light">
              <h5 className="mb-0">Recent Sales <Badge bg="secondary">{sales.length}</Badge></h5>
            </Card.Header>
            <Card.Body className="p-0">
              <Table striped hover responsive className="align-middle text-center">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Staff</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((sale) => (
                    <tr key={sale.id}>
                      <td>#{sale.id}</td>
                      <td>{sale.Customer?.name || 'N/A'}</td>
                      <td>{sale.Staff?.name || 'N/A'}</td>
                      <td><Badge bg="success">${Number(sale.total_amount || 0).toFixed(2)}</Badge></td>
                      <td>{sale.sale_date ? new Date(sale.sale_date).toLocaleDateString() : 'N/A'}</td>
                      <td>
                        <ul className="text-start ps-3 mb-0">
                          {(sale.SaleItems || []).map(item => (
                            <li key={item.id || `${sale.id}-${item.product_id}`}>
                              {item.product?.name || item.product_name || 'Product'} ×{item.quantity} @ ${item.sell_price}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td>
                        <div className="d-flex gap-1 justify-content-center">
                          <Button size="sm" variant="outline-success" onClick={() => handleView(sale)}><EyeIcon style={{ width: 16 }} /></Button>
                          <Button size="sm" variant="outline-primary" onClick={() => handleEdit(sale)}><PencilIcon style={{ width: 16 }} /></Button>
                          <Button size="sm" variant="outline-danger" onClick={() => handleDelete(sale.id)}><TrashIcon style={{ width: 16 }} /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Create/Edit Modal */}
      <Modal show={showModal} onHide={() => { setShowModal(false); setEditingSale(null); }} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingSale ? 'Edit Sale' : 'New Sale'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Customer</Form.Label>
              <Form.Select
                required
                value={String(formData.customer_id)}
                onChange={(e) => setFormData(prev => ({ ...prev, customer_id: e.target.value }))}
              >
                <option value="">Select Customer</option>
                {customers.map(customer => (
                  <option key={customer.id} value={String(customer.id)}>{customer.name}</option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Sale Date</Form.Label>
              <Form.Control
                type="date"
                required
                value={formData.sale_date}
                onChange={(e) => setFormData(prev => ({ ...prev, sale_date: e.target.value }))}
              />
            </Form.Group>

            <Form.Label>Items</Form.Label>
            {formData.items.map((item, index) => (
              <Row key={index} className="mb-2 align-items-center">
                <Col md={5}>
                  <Form.Select
                    required
                    value={item.productId}
                    onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                  >
                    <option value="">Select Product</option>
                    {products.map(product => (
                      <option key={product.id} value={String(product.id)}>
                        {product.name} - ${product.sell_price ?? product.price ?? product.sellPrice ?? 0}
                      </option>
                    ))}
                  </Form.Select>
                </Col>

                <Col md={2}>
                  <Form.Control
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                  />
                </Col>

                <Col md={3}>
                  <Form.Control
                    type="number"
                    step="0.01"
                    value={item.price}
                    readOnly
                  />
                </Col>

                <Col md={2}>
                  {formData.items.length > 1 && (
                    <Button variant="outline-danger" size="sm" onClick={() => removeItem(index)}>Remove</Button>
                  )}
                </Col>
              </Row>
            ))}

            <div className="mb-3">
              <Button variant="outline-success" size="sm" onClick={addItem}>Add Item</Button>
            </div>

            <Row className="mt-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Payment Method</Form.Label>
                  <Form.Select
                    value={formData.paymentMethod}
                    onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Card</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="check">Check</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Total Amount</Form.Label>
                  <Form.Control
                    type="text"
                    readOnly
                    value={Number(formData.total_amount || 0).toFixed(2)}
                    className="bg-light"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mt-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => { setShowModal(false); setEditingSale(null); resetForm(); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingSale ? 'Update' : 'Create'} Sale
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* View Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Sale Details #{viewingSale?.id}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewingSale && (
            <>
              <p><strong>Customer:</strong> {viewingSale.Customer?.name || 'N/A'}</p>
              <p><strong>Date:</strong> {viewingSale.sale_date ? new Date(viewingSale.sale_date).toLocaleString() : 'N/A'}</p>
              <p><strong>Amount:</strong> ${Number(viewingSale.total_amount || 0).toFixed(2)}</p>
              <p><strong>Payment:</strong> {viewingSale.payment_method}</p>
              {viewingSale.notes && <p><strong>Notes:</strong> {viewingSale.notes}</p>}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Sales;
