import React from 'react';
import { Navigate } from 'react-router-dom';
import useAdminStore from '../store/adminStore';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAdminStore();
  const storedUser = localStorage.getItem('admin_user');
  
  if (!isAuthenticated && !storedUser) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

export default ProtectedRoute;
