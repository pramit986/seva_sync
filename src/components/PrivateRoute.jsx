import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PrivateRoute = ({ children, requiredRole }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  if (requiredRole) {
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!roles.includes(currentUser.role)) {
      // Fallback redirects
      if (currentUser.role === 'ngo') return <Navigate to="/ngo-dashboard" />;
      if (currentUser.role === 'nss_coordinator') return <Navigate to="/nss-dashboard" />;
      if (currentUser.role === 'nss_student') return <Navigate to="/nss-student-dashboard" />;
      return <Navigate to="/volunteer-dashboard" />;
    }
  }

  return children;
};

export default PrivateRoute;
