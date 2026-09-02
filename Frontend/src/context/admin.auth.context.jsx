import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginAdmin,
  getAdminProfile,
  logoutAdmin,
} from "../services/admin.auth.api";

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // CHECK AUTH
  // =========================
  const checkAuth = async () => {
    try {
      setLoading(true);

      const data = await getAdminProfile();

      if (data?.success) {
        setAdmin(data.admin);
      } else {
        setAdmin(null);
      }
    } catch (error) {
      console.error("ADMIN AUTH CHECK ERROR =>", error);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOGIN
  // =========================
  const login = async (credentials) => {
    try {
      const data = await loginAdmin(credentials);

      if (data?.success) {
        setAdmin(data.admin);
      }

      return data;
    } catch (error) {
      console.error("ADMIN LOGIN CONTEXT ERROR =>", error);

      return {
        success: false,
        message: "Unable to login. Please try again.",
      };
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const logout = async () => {
    try {
      const data = await logoutAdmin();

      // Local state clear
      setAdmin(null);

      return data;
    } catch (error) {
      console.error("ADMIN LOGOUT CONTEXT ERROR =>", error);

      // Even if backend logout fails,
      // frontend auth state should be cleared.
      setAdmin(null);

      return {
        success: false,
        message: "Logout failed.",
      };
    }
  };

  // =========================
  // PAGE LOAD AUTH CHECK
  // =========================
  useEffect(() => {
    checkAuth();
  }, []);

  // =========================
  // CONTEXT VALUE
  // =========================
  const value = {
    // Admin data
    admin,
    setAdmin,

    // States
    loading,
    isAuthenticated: !!admin,

    // Auth functions
    login,
    logout,
    checkAuth,
  };

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================
export const useAdminAuthContext = () => {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error(
      "useAdminAuthContext must be used inside AdminAuthProvider"
    );
  }

  return context;
};

export default AdminAuthContext;