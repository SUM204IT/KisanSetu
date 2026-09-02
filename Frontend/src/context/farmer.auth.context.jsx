import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginFarmer,
  registerFarmer,
  getFarmerProfile,
  logoutFarmer,
} from "../services/farmer.auth.api";

const FarmerAuthContext = createContext(null);

export const FarmerAuthProvider = ({ children }) => {
  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // CHECK AUTH
  // =========================
  const checkAuth = async () => {
    try {
      setLoading(true);

      const data = await getFarmerProfile();

      if (data?.success) {
        setFarmer(data.farmer);
      } else {
        setFarmer(null);
      }
    } catch (error) {
      console.error(
        "FARMER AUTH CHECK ERROR =>",
        error
      );

      setFarmer(null);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOGIN
  // =========================
  const login = async (credentials) => {
    try {
      const data = await loginFarmer(credentials);

      if (data?.success) {
        setFarmer(data.farmer);
      }

      return data;
    } catch (error) {
      console.error(
        "FARMER LOGIN CONTEXT ERROR =>",
        error
      );

      return {
        success: false,
        message: "Unable to login. Please try again.",
      };
    }
  };

  // =========================
  // REGISTER
  // =========================
  const register = async (farmerData) => {
    try {
      return await registerFarmer(farmerData);
    } catch (error) {
      console.error(
        "FARMER REGISTER CONTEXT ERROR =>",
        error
      );

      return {
        success: false,
        message:
          "Unable to register. Please try again.",
      };
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const logout = async () => {
    try {
      const data = await logoutFarmer();

      setFarmer(null);

      return data;
    } catch (error) {
      console.error(
        "FARMER LOGOUT CONTEXT ERROR =>",
        error
      );

      setFarmer(null);

      return {
        success: false,
        message: "Logout failed.",
      };
    }
  };

  // =========================
  // CHECK LOGIN ON PAGE LOAD
  // =========================
  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    farmer,
    setFarmer,
    loading,
    isAuthenticated: !!farmer,

    login,
    register,
    logout,
    checkAuth,
  };

  return (
    <FarmerAuthContext.Provider value={value}>
      {children}
    </FarmerAuthContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================
export const useFarmerAuthContext = () => {
  const context = useContext(FarmerAuthContext);

  if (!context) {
    throw new Error(
      "useFarmerAuthContext must be used inside FarmerAuthProvider"
    );
  }

  return context;
};

export default FarmerAuthContext;