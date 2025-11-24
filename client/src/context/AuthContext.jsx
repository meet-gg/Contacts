import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/me', {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.data);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await fetch('/api/sign-in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      
      if (data.success) {
        setUser(data.data.user);
        return true;
      } else {
        const errorMessage = data.errors && data.errors.length > 0 
          ? `${data.message}: ${data.errors.map(e => e.msg || e).join(', ')}`
          : data.message || 'Login failed';
        alert(errorMessage);
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred during login');
      return false;
    }
  };

  const signup = async (name, email, password, confirmPassword) => {
    try {
      const response = await fetch('/api/sign-up', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, confirmPassword }),
      });
      const data = await response.json();

      if (data.success) {
        setUser(data.data.user);
        return true;
      } else {
        const errorMessage = data.errors && data.errors.length > 0 
          ? `${data.message}: ${data.errors.map(e => e.msg || e).join(', ')}`
          : data.message || 'Signup failed';
        alert(errorMessage);
        return false;
      }
    } catch (error) {
      console.error('Signup error:', error);
      alert('An error occurred during signup');
      return false;
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/logout', {
        method: 'POST',
      });
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
