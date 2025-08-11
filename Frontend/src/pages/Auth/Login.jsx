// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// import toast from 'react-hot-toast';
// import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
  
//   // const { login, user } = useAuth();
//   // const navigate = useNavigate();

//   // // Redirect if already logged in
//   // useEffect(() => {
//   //   if (user) {
//   //     navigate(user.role === 'admin' ? '/dashboard' : '/products');
//   //   }
//   // }, [user, navigate]);
// const { user, login } = useAuth();
// const navigate = useNavigate();

// useEffect(() => {
  
//   if (user) {
//     if (user.data.role === 'admin') {
//       navigate('/dashboard');
//     } else if (user.data.role === 'staff') {
//       navigate('/products');
//     }
//   }
// }, [user, navigate]);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//     setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const result = await login(formData);
//       // if (result.success) {
//       //   toast.success('Login successful!');
//       //   navigate(user?.role === 'admin' ? '/dashboard' : '/products');
//       // }
//       console.log(result)
//        if (result.success) {
//   toast.success('Login successful!');
//   // Just navigate to a generic page, let useEffect handle the role-based redirect
//   navigate('/');
//      }
//       else {
//         setError(result.error);
//         toast.error(result.error);
//       }
//     } catch (error) {
//       setError('Login failed. Please try again.');
//       toast.error('Login failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container className="py-5">
//       <Row className="justify-content-center">
//         <Col md={6} lg={4}>
//           <Card className="shadow">
//             <Card.Body className="p-4">
//               <div className="text-center mb-4">
//                 <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
//                      style={{ width: '60px', height: '60px' }}>
//                   <span className="fw-bold fs-3">I</span>
//                 </div>
//                 <h2 className="fw-bold">Sign in to your account</h2>
//                 <p className="text-muted">
//                   Or{' '}
//                   <Link to="/register" className="text-decoration-none">
//                     create a new account
//                   </Link>
//                 </p>
//               </div>
              
//               {error && <Alert variant="danger">{error}</Alert>}
              
//               <Form onSubmit={handleSubmit}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Email address</Form.Label>
//                   <Form.Control
//                     type="email"
//                     name="email"
//                     placeholder="Enter your email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label>Password</Form.Label>
//                   <InputGroup>
//                     <Form.Control
//                       type={showPassword ? 'text' : 'password'}
//                       name="password"
//                       placeholder="Enter your password"
//                       value={formData.password}
//                       onChange={handleChange}
//                       required
//                     />
//                     <Button 
//                       variant="outline-secondary" 
//                       onClick={() => setShowPassword(!showPassword)}
//                     >
//                       {showPassword ? (
//                         <EyeSlashIcon style={{ width: '20px', height: '20px' }} />
//                       ) : (
//                         <EyeIcon style={{ width: '20px', height: '20px' }} />
//                       )}
//                     </Button>
//                   </InputGroup>
//                 </Form.Group>

//                 <Button 
//                   variant="primary" 
//                   type="submit" 
//                   className="w-100 mb-3"
//                   disabled={loading}
//                 >
//                   {loading ? 'Signing in...' : 'Sign in'}
//                 </Button>

//                 <div className="text-center">
//                   <Link to="/" className="text-decoration-none">
//                     Back to Home
//                   </Link>
//                 </div>
//               </Form>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Login;


import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  InputGroup
} from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { user, login } = useAuth();
  const navigate = useNavigate();

  // Role-based redirect when user changes
  useEffect(() => {
    const role = user?.data?.role; // safe access
    if (role) {
      if (role === 'admin') {
        navigate('/dashboard');
      } else if (role === 'staff') {
        navigate('/products');
      }
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData);
      
      if (result.success) {
        toast.success('Login successful!');
        // Navigate to home; useEffect will handle role-based redirect
        navigate('/');
      } else {
        setError(result.error);
        toast.error(result.error);
      }
    } catch (error) {
      setError('Login failed. Please try again.');
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} lg={4}>
          <Card className="shadow">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <div
                  className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: '60px', height: '60px' }}
                >
                  <span className="fw-bold fs-3">I</span>
                </div>
                <h2 className="fw-bold">Sign in to your account</h2>
                <p className="text-muted">
                  Or{' '}
                  <Link to="/register" className="text-decoration-none">
                    create a new account
                  </Link>
                </p>
              </div>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <InputGroup>
                    <Form.Control
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <Button
                      variant="outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeSlashIcon style={{ width: '20px', height: '20px' }} />
                      ) : (
                        <EyeIcon style={{ width: '20px', height: '20px' }} />
                      )}
                    </Button>
                  </InputGroup>
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 mb-3"
                  disabled={loading}
                >
                  {loading ? 'Signing in...' : 'Sign in'}
                </Button>

                <div className="text-center">
                  <Link to="/" className="text-decoration-none">
                    Back to Home
                  </Link>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
