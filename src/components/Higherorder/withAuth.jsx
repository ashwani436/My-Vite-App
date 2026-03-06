/* eslint-disable no-unused-vars */
import React from 'react';
import { Navigate } from "react-router-dom";

const withAuth = (WrappedComponent) => {
  const AuthComponent = (props) => {
    console.log('withAuth props', props);

    const isAuthenticated = localStorage.getItem('token');

    return isAuthenticated ? <WrappedComponent {...props} /> : <Navigate to="/login" replace />;
  };

  return AuthComponent;
};

export default withAuth;
