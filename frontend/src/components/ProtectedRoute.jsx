import React from "react";
import { Navigate } from "react-router-dom";

const getUser = () => {
  const u = localStorage.getItem("user");
  return u ? JSON.parse(u) : null;
};

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const user = getUser();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles.length && !allowedRoles.includes(user.role)) return <Navigate to="/login" replace />;
  return children;
}