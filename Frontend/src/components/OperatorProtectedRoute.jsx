import React from "react";
import { Navigate } from "react-router";
import { useOperatorAuthContext } from "../context/operator.auth.context";

const OperatorProtectedRoute = ({ children }) => {
  const { loading, isAuthenticated } = useOperatorAuthContext();

  // Session check chal raha hai
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4" />

          <p className="text-gray-400">
            Checking operator session...
          </p>
        </div>
      </div>
    );
  }

  // Login nahi hai
  if (!isAuthenticated) {
    return <Navigate to="/operator/login" replace />;
  }

  // Login hai
  return children;
};

export default OperatorProtectedRoute;