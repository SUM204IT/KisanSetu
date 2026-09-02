import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginOperator,
  getMyCentre,
  logoutOperator,
} from "../services/operator.auth.api";

const OperatorAuthContext = createContext(null);

export const OperatorAuthProvider = ({ children }) => {
  const [operator, setOperator] = useState(null);
  const [centre, setCentre] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // CHECK AUTH
  // =========================
  const checkAuth = async () => {
    try {
      setLoading(true);

      const data = await getMyCentre();

      if (data?.success) {
        setCentre(data.centre);

        // If backend sends operator object
        if (data.operator) {
          setOperator(data.operator);
        }
      } else {
        setOperator(null);
        setCentre(null);
      }
    } catch (error) {
      console.error(
        "OPERATOR AUTH CHECK ERROR =>",
        error
      );

      setOperator(null);
      setCentre(null);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOGIN
  // =========================
  const login = async (credentials) => {
    try {
      const data = await loginOperator(credentials);

      if (data?.success) {
        setOperator(data.operator || null);

        // If login response also contains centre
        if (data.centre) {
          setCentre(data.centre);
        } else {
          // Fetch assigned centre
          const centreData = await getMyCentre();

          if (centreData?.success) {
            setCentre(centreData.centre);
          }
        }
      }

      return data;
    } catch (error) {
      console.error(
        "OPERATOR LOGIN CONTEXT ERROR =>",
        error
      );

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
      const data = await logoutOperator();

      setOperator(null);
      setCentre(null);

      return data;
    } catch (error) {
      console.error(
        "OPERATOR LOGOUT CONTEXT ERROR =>",
        error
      );

      setOperator(null);
      setCentre(null);

      return {
        success: false,
        message: "Logout failed.",
      };
    }
  };

  // =========================
  // PAGE LOAD
  // =========================
  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    operator,
    setOperator,

    centre,
    setCentre,

    loading,
    isAuthenticated: !!operator || !!centre,

    login,
    logout,
    checkAuth,
  };

  return (
    <OperatorAuthContext.Provider value={value}>
      {children}
    </OperatorAuthContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================
export const useOperatorAuthContext = () => {
  const context = useContext(OperatorAuthContext);

  if (!context) {
    throw new Error(
      "useOperatorAuthContext must be used inside OperatorAuthProvider"
    );
  }

  return context;
};

export default OperatorAuthContext;