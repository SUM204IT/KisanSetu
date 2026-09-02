import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { FarmerAuthProvider } from "./context/farmer.auth.context";
import { AdminAuthProvider } from "./context/admin.auth.context";
import { OperatorAuthProvider } from "./context/operator.auth.context";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AdminAuthProvider>
      <OperatorAuthProvider>
        <FarmerAuthProvider>
          <App />
        </FarmerAuthProvider>
      </OperatorAuthProvider>
    </AdminAuthProvider>
  </React.StrictMode>
);