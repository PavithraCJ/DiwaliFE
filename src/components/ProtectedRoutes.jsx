// components/ProtectedRoute.js
import React from 'react';
import { Navigate, useLocation } from 'react-router';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  
  // Check if user is authenticated
  // Replace this with your actual authentication logic
  const isAuthenticated = () => {
    const token = localStorage.getItem('uuid');
    return !!token; // Returns true if token exists
  };

  // If not authenticated, redirect to login page
  if (!isAuthenticated()) {
    return (
      <Navigate 
        to="/login" 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // If authenticated, render the protected component
  return children;
};

export default ProtectedRoute;