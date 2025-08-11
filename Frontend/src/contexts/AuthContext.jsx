// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { authAPI } from '../services/api';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       // Verify token and get user profile
//       authAPI.getProfile()
//         .then(response => {
//           setUser(response.data.data);
//         })
//         .catch(() => {
//           localStorage.removeItem('token');
//         })
//         .finally(() => {
//           setLoading(false);
//         });
//     } else {
//       setLoading(false);
//     }
//   }, []);

//   const login = async (credentials) => {
//   try {
//     const response = await authAPI.login(credentials);
//     const { token,id } = response.data;
//     localStorage.setItem('token', token );
//     localStorage.setItem('staff_id',id);

//     // Fetch user profile after login to ensure consistency
//     const profileResponse = await authAPI.getProfile();
//     setUser(profileResponse.data);

//     return { success: true };
//   } catch (error) {
//     return { 
//       success: false, 
//       error: error.response?.data?.message || 'Login failed' 
//     };
//   }
// };

//   const register = async (userData) => {
//     try {
//       const response = await authAPI.register(userData);
//       return { success: true, data: response.data };
//     } catch (error) {
//       return { 
//         success: false, 
//         error: error.response?.data?.message || 'Registration failed' 
//       };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     setUser(null);
//   };

//   const isAdmin = () => user?.data?.role === 'admin';
//   const isStaff = () => user?.data?.role === 'staff';

//   const value = {
//     user,
//     login,
//     register,
//     logout,
//     isAdmin,
//     isStaff,
//     loading
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null means "no profile yet"
  const [loading, setLoading] = useState(true);

  // Restore profile from token on first load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    authAPI.getProfile()
      .then((res) => {
        setUser(res.data?.data || null);
      })
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('staff_id');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  // Login
    const login = async (credentials) => {
    try {
      const res = await authAPI.login(credentials);
      const { token, id } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('staff_id', id);

      const profileRes = await authAPI.getProfile();
      setUser(profileRes.data?.data || null);

      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Login failed' };
    }
  };

  // Register
  const register = async (data) => {
    try {
      const res = await authAPI.register(data);
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || 'Registration failed',
      };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('staff_id');
    setUser(null);
  };

  // Role checks — safe even if user is null
  const isAdmin = () => user?.role === 'admin';
  const isStaff = () => user?.role === 'staff';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAdmin,
        isStaff,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
