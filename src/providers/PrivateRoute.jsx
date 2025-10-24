import React, { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
    const location = useLocation();
    console.log('from private route: ', location)
  const { user } = useContext(AuthContext);

  if (user && user.email) {
    return children;
  } else {
   return <Navigate state={location.pathname} to="/auth/login"></Navigate>;
  }
};

export default PrivateRoute;
