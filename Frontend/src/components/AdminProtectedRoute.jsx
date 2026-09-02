import React from "react";
import { Navigate } from "react-router";
import { useAdminAuthContext } from "../context/admin.auth.context";

const AdminProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAdminAuthContext();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111827] flex items-center justify-center text-white">
        Checking admin session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default AdminProtectedRoute;