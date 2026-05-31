import { createContext, useContext, useState, useEffect } from 'react';

/**
 * Auth Context - manages authentication state across the app.
 * Stores user info and token in localStorage for persistence.
 */
const AuthContext = createContext(null);

// Custom hook to use auth context
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, check localStorage for existing login
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Login - save user data and token
  const login = (userData) => {
    const userInfo = {
      id: userData.id,
      name: userData.name,
      email: userData.email,
      role: userData.role,
    };
    setUser(userInfo);
    localStorage.setItem('token', userData.token);
    localStorage.setItem('user', JSON.stringify(userInfo));
  };

  // Logout - clear everything
  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Computed flags for role checking
  const isAdmin = user?.role === 'ADMIN';
  const isUser = user?.role === 'USER';
  const isAuthenticated = !!user;

  const value = {
    user,
    login,
    logout,
    isAdmin,
    isUser,
    isAuthenticated,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
