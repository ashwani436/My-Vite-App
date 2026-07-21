import React from "react";
import { Navigate } from "react-router-dom";

const withAuth = (WrappedComponent) => {

  const AuthComponent = (props) => {

    const token = localStorage.getItem("token");

    if (!token) {
      return <Navigate to="/login" replace />;
    }

    return <WrappedComponent {...props} />;
  };

  AuthComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;

  return AuthComponent;
};

export default withAuth;