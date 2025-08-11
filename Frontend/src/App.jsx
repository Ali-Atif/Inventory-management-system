// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './contexts/AuthContext';
// import { Toaster } from 'react-hot-toast';
// import NavigationBar from './components/Layout/NavigationBar';
// import ProtectedRoute from './components/Auth/ProtectedRoute';
// import Home from './pages/Home';
// import Login from './pages/Auth/Login';
// import Register from './pages/Auth/Register';
// import Dashboard from './pages/Dashboard';
// import Products from './pages/Products';
// import Categories from './pages/Categories';
// import Sales from './pages/Sales';
// import Purchases from './pages/Purchases';
// import Customers from './pages/Customers';
// import Suppliers from './pages/Suppliers';
// import Staff from './pages/Staff';
// import NotFound from './pages/NotFound';
// import Unauthorized from './pages/Unauthorized';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="min-vh-100 bg-light">
//           <NavigationBar />
//           <main>
//             <Routes>
//               {/* Public Routes */}
//               <Route path="/" element={<Home />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//               <Route path="/unauthorized" element={<Unauthorized />} />
              
//               {/* Admin Only Routes */}
//               <Route path="/dashboard" element={
//                 <ProtectedRoute requiredRole="admin">
//                   <Dashboard />
//                 </ProtectedRoute>
//               } />
//               <Route path="/purchases" element={
//                 <ProtectedRoute requiredRole="admin">
//                   <Purchases />
//                 </ProtectedRoute>
//               } />
//               <Route path="/staff" element={
//                 <ProtectedRoute requiredRole="admin">
//                   <Staff />
//                 </ProtectedRoute>
//               } />
              
//               {/* Admin & Staff Routes */}
//               <Route path="/products" element={
//                 <ProtectedRoute>
//                   <Products />
//                 </ProtectedRoute>
//               } />
//               <Route path="/categories" element={
//                 <ProtectedRoute>
//                   <Categories />
//                 </ProtectedRoute>
//               } />
//               <Route path="/sales" element={
//                 <ProtectedRoute>
//                   <Sales />
//                 </ProtectedRoute>
//               } />
//               <Route path="/customers" element={
//                 <ProtectedRoute>
//                   <Customers />
//                 </ProtectedRoute>
//               } />
//               <Route path="/suppliers" element={
//                 <ProtectedRoute>
//                   <Suppliers />
//                 </ProtectedRoute>
//               } />
              
//               <Route path="*" element={<NotFound />} />
//             </Routes>
//           </main>
//           <Toaster position="top-right" />
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;


import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Toaster } from "react-hot-toast";

import NavigationBar from "./components/Layout/NavigationBar";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Sales from "./pages/Sales";
import Purchases from "./pages/Purchases";
import Customers from "./pages/Customers";
import Suppliers from "./pages/Suppliers";
import Staff from "./pages/Staff";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-vh-100 bg-light">
          <NavigationBar />
          <main>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/unauthorized" element={<Unauthorized />} />

              {/* Admin Only */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/purchases"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Purchases />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/staff"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Staff />
                  </ProtectedRoute>
                }
              />

              {/* Admin + Staff */}
              <Route
                path="/products"
                element={
                  <ProtectedRoute allowedRoles={["admin", "staff"]}>
                    <Products />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/categories"
                element={
                  <ProtectedRoute allowedRoles={["admin", "staff"]}>
                    <Categories />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sales"
                element={
                  <ProtectedRoute allowedRoles={["admin", "staff"]}>
                    <Sales />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customers"
                element={
                  <ProtectedRoute allowedRoles={["admin", "staff"]}>
                    <Customers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/suppliers"
                element={
                  <ProtectedRoute allowedRoles={["admin", "staff"]}>
                    <Suppliers />
                  </ProtectedRoute>
                }
              />

              {/* 404 Page */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
