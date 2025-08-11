// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Button, Modal, Form, InputGroup, Spinner } from 'react-bootstrap';
// import { categoriesAPI } from '../services/api';
// import { 
//   PlusIcon, 
//   MagnifyingGlassIcon, 
//   PencilIcon, 
//   TrashIcon,
//   TagIcon
// } from '@heroicons/react/24/outline';
// import toast from 'react-hot-toast';

// const Categories = () => {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [editingCategory, setEditingCategory] = useState(null);
//   const [formData, setFormData] = useState({
//     name: '',
//     description: ''
//   });

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const response = await categoriesAPI.getAll();
//       setCategories(response.data.data);
//     } catch (error) {
//       toast.error('Failed to fetch categories');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = async (query) => {
//     if (query.trim()) {
//       try {
//         const response = await categoriesAPI.search(query);
//         setCategories(response.data.data);
//       } catch (error) {
//         toast.error('Search failed');
//       }
//     } else {
//       fetchCategories();
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingCategory) {
//         await categoriesAPI.update(editingCategory.id, formData);
//         toast.success('Category updated successfully');
//       } else {
//         await categoriesAPI.create(formData);
//         toast.success('Category created successfully');
//       }
//       setShowModal(false);
//       setEditingCategory(null);
//       resetForm();
//       fetchCategories();
//     } catch (error) {
//       toast.error(editingCategory ? 'Failed to update category' : 'Failed to create category');
//     }
//   };

//   const handleEdit = (category) => {
//     setEditingCategory(category);
//     setFormData({
//       name: category.name,
//       description: category.description
//     });
//     setShowModal(true);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this category?')) {
//       try {
//         await categoriesAPI.delete(id);
//         toast.success('Category deleted successfully');
//         fetchCategories();
//       } catch (error) {
//         toast.error('Failed to delete category');
//       }
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       name: '',
//       description: ''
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

//   return (
//     <Container className="py-4">
//       {/* Header */}
//       <Row className="mb-4">
//         <Col>
//           <Card>
//             <Card.Body>
//               <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
//                 <div>
//                   <h1 className="h3 mb-1">Categories</h1>
//                   <p className="text-muted mb-0">Organize your products with categories</p>
//                 </div>
//                 <Button variant="primary" onClick={() => setShowModal(true)} className="mt-3 mt-sm-0">
//                   <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
//                   Add Category
//                 </Button>
//               </div>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Search */}
//       <Row className="mb-4">
//         <Col>
//           <Card>
//             <Card.Body>
//               <InputGroup>
//                 <InputGroup.Text>
//                   <MagnifyingGlassIcon style={{ width: '16px', height: '16px' }} />
//                 </InputGroup.Text>
//                 <Form.Control
//                   type="text"
//                   placeholder="Search categories..."
//                   value={searchQuery}
//                   onChange={(e) => {
//                     setSearchQuery(e.target.value);
//                     handleSearch(e.target.value);
//                   }}
//                 />
//               </InputGroup>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Categories Grid */}
//       <Row>
//         {categories.length > 0 ? (
//           categories.map((category) => (
//             <Col md={6} lg={4} key={category.id} className="mb-4">
//               <Card className="h-100 card-hover">
//                 <Card.Body>
//                   <div className="d-flex justify-content-between align-items-start mb-3">
//                     <div className="d-flex align-items-center">
//                       <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
//                         <TagIcon style={{ width: '24px', height: '24px' }} className="text-primary" />
//                       </div>
//                       <div>
//                         <h5 className="mb-1">{category.name}</h5>
//                         <p className="text-muted mb-0 small">{category.description}</p>
//                       </div>
//                     </div>
//                     <div className="d-flex gap-1">
//                       <Button 
//                         variant="outline-primary" 
//                         size="sm"
//                         onClick={() => handleEdit(category)}
//                       >
//                         <PencilIcon style={{ width: '14px', height: '14px' }} />
//                       </Button>
//                       <Button 
//                         variant="outline-danger" 
//                         size="sm"
//                         onClick={() => handleDelete(category.id)}
//                       >
//                         <TrashIcon style={{ width: '14px', height: '14px' }} />
//                       </Button>
//                     </div>
//                   </div>
//                   <div className="border-top pt-3">
//                     <div className="d-flex justify-content-between text-muted small">
//                       <span>Products: {category.productCount || 0}</span>
//                       <span>Created: {new Date(category.createdAt).toLocaleDateString()}</span>
//                     </div>
//                   </div>
//                 </Card.Body>
//               </Card>
//             </Col>
//           ))
//         ) : (
//           <Col>
//             <Card className="text-center py-5">
//               <Card.Body>
//                 <TagIcon style={{ width: '48px', height: '48px' }} className="text-muted mx-auto mb-3" />
//                 <h5>No categories</h5>
//                 <p className="text-muted">Get started by creating a new category.</p>
//                 <Button variant="primary" onClick={() => setShowModal(true)}>
//                   Add Category
//                 </Button>
//               </Card.Body>
//             </Card>
//           </Col>
//         )}
//       </Row>

//       {/* Modal */}
//       <Modal show={showModal} onHide={() => setShowModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>{editingCategory ? 'Edit Category' : 'Add New Category'}</Modal.Title>
//         </Modal.Header>
//         <Form onSubmit={handleSubmit}>
//           <Modal.Body>
//             <Form.Group className="mb-3">
//               <Form.Label>Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={(e) => setFormData({...formData, name: e.target.value})}
//               />
//             </Form.Group>
//             <Form.Group className="mb-3">
//               <Form.Label>Description</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={3}
//                 value={formData.description}
//                 onChange={(e) => setFormData({...formData, description: e.target.value})}
//               />
//             </Form.Group>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => {
//               setShowModal(false);
//               setEditingCategory(null);
//               resetForm();
//             }}>
//               Cancel
//             </Button>
//             <Button variant="primary" type="submit">
//               {editingCategory ? 'Update' : 'Create'}
//             </Button>
//           </Modal.Footer>
//         </Form>
//       </Modal>
//     </Container>
//   );
// };

// export default Categories;


import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, InputGroup, Spinner } from 'react-bootstrap';
import { categoriesAPI } from '../services/api';
import { 
  PlusIcon, 
  MagnifyingGlassIcon, 
  PencilIcon, 
  TrashIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false); // Category add/edit modal
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  // New: States for products modal
  const [showProductsModal, setShowProductsModal] = useState(false);
  const [selectedCategoryProducts, setSelectedCategoryProducts] = useState([]);
  const [selectedCategoryName, setSelectedCategoryName] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (query.trim()) {
      try {
        const response = await categoriesAPI.search(query);
              const data = response.data.data;

        // setCategories(response.data.data);
         setCategories(Array.isArray(data) ? data : [data]);
      } catch (error) {
        toast.error('Search failed');
      }
    } else {
      fetchCategories();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await categoriesAPI.update(editingCategory.id, formData);
        toast.success('Category updated successfully');
      } else {
        await categoriesAPI.create(formData);
        toast.success('Category created successfully');
      }
      setShowModal(false);
      setEditingCategory(null);
      resetForm();
      fetchCategories();
    } catch (error) {
      toast.error(editingCategory ? 'Failed to update category' : 'Failed to create category');
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await categoriesAPI.delete(id);
        toast.success('Category deleted successfully');
        fetchCategories();
      } catch (error) {
        toast.error('Failed to delete category');
      }
    }
  };

  const handleShowProducts = (category) => {
    setSelectedCategoryProducts(category.Products || []);
    setSelectedCategoryName(category.name);
    setShowProductsModal(true);
  };

  const resetForm = () => {
    setFormData({ name: '', description: '' });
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
  //                 <h1 className="h3 mb-1">Categories</h1>
  //                 <p className="text-muted mb-0">Organize your products with categories</p>
  //               </div>
  //               <Button variant="primary" onClick={() => setShowModal(true)} className="mt-3 mt-sm-0">
  //                 <PlusIcon style={{ width: '16px', height: '16px', marginRight: '5px' }} />
  //                 Add Category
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
  //                 placeholder="Search categories..."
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

  //     {/* Categories Grid */}
  //     <Row>
  //       {console.log("categories",categories)}
  //       {categories.length > 0 ? (
  //         categories.map((category) => (
  //           <Col md={6} lg={4} key={category.id} className="mb-4">
  //             <Card
  //               className="h-100 card-hover"
  //               onClick={() => handleShowProducts(category)}
  //               style={{ cursor: 'pointer' }}
  //             >
  //               <Card.Body>
  //                 <div className="d-flex justify-content-between align-items-start mb-3">
  //                   <div className="d-flex align-items-center">
  //                     <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
  //                       <TagIcon style={{ width: '24px', height: '24px' }} className="text-primary" />
  //                     </div>
  //                     <div>
  //                       <h5 className="mb-1">{category.name}</h5>
  //                       <p className="text-muted mb-0 small">{category.description}</p>
  //                     </div>
  //                   </div>
  //                   <div className="d-flex gap-1">
  //                     <Button
  //                       variant="outline-primary"
  //                       size="sm"
  //                       onClick={(e) => { e.stopPropagation(); handleEdit(category); }}
  //                     >
  //                       <PencilIcon style={{ width: '14px', height: '14px' }} />
  //                     </Button>
  //                     <Button
  //                       variant="outline-danger"
  //                       size="sm"
  //                       onClick={(e) => { e.stopPropagation(); handleDelete(category.id); }}
  //                     >
  //                       <TrashIcon style={{ width: '14px', height: '14px' }} />
  //                     </Button>
  //                   </div>
  //                 </div>
  //                 <div className="border-top pt-3">
  //                   <div className="d-flex justify-content-between text-muted small">
  //                     <span>Products: {category.Products.length || 0}</span>
  //                     <span>Created: {new Date(category.createdAt).toLocaleDateString()}</span>
  //                   </div>
  //                 </div>
  //               </Card.Body>
  //             </Card>
  //           </Col>
  //         ))
  //       ) : (
  //         <Col>
  //           <Card className="text-center py-5">
  //             <Card.Body>
  //               <TagIcon style={{ width: '48px', height: '48px' }} className="text-muted mx-auto mb-3" />
  //               <h5>No categories</h5>
  //               <p className="text-muted">Get started by creating a new category.</p>
  //               <Button variant="primary" onClick={() => setShowModal(true)}>
  //                 Add Category
  //               </Button>
  //             </Card.Body>
  //           </Card>
  //         </Col>
  //       )}
  //     </Row>

  //     {/* Category Add/Edit Modal */}
  //     <Modal show={showModal} onHide={() => setShowModal(false)}>
  //       <Modal.Header closeButton>
  //         <Modal.Title>{editingCategory ? 'Edit Category' : 'Add New Category'}</Modal.Title>
  //       </Modal.Header>
  //       <Form onSubmit={handleSubmit}>
  //         <Modal.Body>
  //           <Form.Group className="mb-3">
  //             <Form.Label>Name</Form.Label>
  //             <Form.Control
  //               type="text"
  //               required
  //               value={formData.name}
  //               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
  //             />
  //           </Form.Group>
  //           <Form.Group className="mb-3">
  //             <Form.Label>Description</Form.Label>
  //             <Form.Control
  //               as="textarea"
  //               rows={3}
  //               value={formData.description}
  //               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
  //             />
  //           </Form.Group>
  //         </Modal.Body>
  //         <Modal.Footer>
  //           <Button
  //             variant="secondary"
  //             onClick={() => {
  //               setShowModal(false);
  //               setEditingCategory(null);
  //               resetForm();
  //             }}
  //           >
  //             Cancel
  //           </Button>
  //           <Button variant="primary" type="submit">
  //             {editingCategory ? 'Update' : 'Create'}
  //           </Button>
  //         </Modal.Footer>
  //       </Form>
  //     </Modal>

  //     {/* Products Modal */}
  //     <Modal show={showProductsModal} onHide={() => setShowProductsModal(false)} size="lg">
  //       <Modal.Header closeButton>
  //         <Modal.Title>Products in {selectedCategoryName}</Modal.Title>
  //       </Modal.Header>
  //       <Modal.Body>
  //         {selectedCategoryProducts.length > 0 ? (
  //           <table className="table table-bordered table-striped">
  //             <thead>
  //               <tr>
  //                 <th>Name</th>
  //                 <th>SKU</th>
  //                 <th>Barcode</th>
  //                 <th>Quantity</th>
  //               </tr>
  //             </thead>
  //             <tbody>
  //               {selectedCategoryProducts.map((product) => (
  //                 <tr key={product.id}>
  //                   <td>{product.name}</td>
  //                   <td>{product.sku}</td>
  //                   <td>{product.barcode}</td>
  //                   <td>{product.quantity}</td>
  //                 </tr>
  //               ))}
  //             </tbody>
  //           </table>
  //         ) : (
  //           <p className="text-muted">No products in this category.</p>
  //         )}
  //       </Modal.Body>
  //       <Modal.Footer>
  //         <Button variant="secondary" onClick={() => setShowProductsModal(false)}>
  //           Close
  //         </Button>
  //       </Modal.Footer>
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
                <h1 className="h3 fw-bold mb-1">📂 Categories</h1>
                <p className="text-muted mb-0">Easily organize and manage your product categories</p>
              </div>
              <Button
                variant="primary"
                onClick={() => setShowModal(true)}
                className="d-flex align-items-center gap-2 shadow-sm"
              >
                <PlusIcon style={{ width: 18, height: 18 }} />
                Add Category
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
                placeholder="Search categories..."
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

    {/* Categories Grid */}
    <Row>
      {categories.length > 0 ? (
        categories.map((category) => (
          <Col md={6} lg={4} key={category.id} className="mb-4">
            <Card
              className="h-100 border-0 shadow-sm rounded-4 hover-shadow"
              onClick={() => handleShowProducts(category)}
              style={{ cursor: "pointer", transition: "transform 0.15s ease-in-out" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
                      <TagIcon style={{ width: 28, height: 28 }} className="text-primary" />
                    </div>
                    <div>
                      <h5 className="mb-1 fw-semibold">{category.name}</h5>
                      <p className="text-muted mb-0 small">{category.description}</p>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="rounded-circle p-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(category);
                      }}
                    >
                      <PencilIcon style={{ width: 16, height: 16 }} />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      className="rounded-circle p-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(category.id);
                      }}
                    >
                      <TrashIcon style={{ width: 16, height: 16 }} />
                    </Button>
                  </div>
                </div>
                <div className="border-top pt-3 small text-muted d-flex justify-content-between">
                  <span>Products: {category.Products.length || 0}</span>
                  <span>{new Date(category.createdAt).toLocaleDateString()}</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))
      ) : (
        <Col>
          <Card className="text-center py-5 shadow-sm border-0 rounded-4">
            <Card.Body>
              <TagIcon style={{ width: 50, height: 50 }} className="text-muted mb-3" />
              <h5 className="fw-semibold">No categories</h5>
              <p className="text-muted">Get started by creating a new category.</p>
              <Button variant="primary" onClick={() => setShowModal(true)} className="shadow-sm">
                Add Category
              </Button>
            </Card.Body>
          </Card>
        </Col>
      )}
    </Row>

    {/* Category Add/Edit Modal */}
    <Modal show={showModal} onHide={() => setShowModal(false)} centered>
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold">
          {editingCategory ? "Edit Category" : "Add New Category"}
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter category name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter a brief description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <Button
            variant="light"
            onClick={() => {
              setShowModal(false);
              setEditingCategory(null);
              resetForm();
            }}
          >
            Cancel
          </Button>
          <Button variant="primary" type="submit">
            {editingCategory ? "Update" : "Create"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>

    {/* Products Modal */}
    <Modal show={showProductsModal} onHide={() => setShowProductsModal(false)} size="lg" centered>
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold">Products in {selectedCategoryName}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {selectedCategoryProducts.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Barcode</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {selectedCategoryProducts.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{product.barcode}</td>
                    <td>{product.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No products in this category.</p>
        )}
      </Modal.Body>
      <Modal.Footer className="border-0 pt-0">
        <Button variant="light" onClick={() => setShowProductsModal(false)}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  </Container>
);

};

export default Categories;
