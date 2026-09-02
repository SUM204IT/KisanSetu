import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",

  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

export async function loginAdmin({ email, password }) {
  try {
    const response = await api.post("/admin/login", {
      email,
      password,
    });

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to login. Please try again.",
    };
  }
}

// =========================
// ADMIN PROFILE / AUTH CHECK
// =========================
export async function getAdminProfile() {
  try {
    const response = await api.get("/admin/profile");

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch admin profile.",
    };
  }
}

export async function getOperators() {
  try {
    const response = await api.get(
      "/admin/all/operators"
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch operators.",
    };
  }
}

export async function createOperator(operatorData) {
  try {
    const response = await api.post(
      "/admin/register/operator",
      operatorData
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to create operator.",
    };
  }
}

export async function getCentres() {
  try {
    const response = await api.get(
      "/admin/getAll/procurementCenters"
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch procurement centres.",
    };
  }
}

export async function createCentre(centreData) {
  try {
    const response = await api.post(
      "/admin/create/procurementCenter",
      centreData
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to create procurement centre.",
    };
  }
}

export async function logoutAdmin() {
  try {
    const response = await api.post(
      "/admin/logout"
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Logout failed.",
    };
  }
}

export async function toggleOperatorStatus(operatorId) {
  try {
    const response = await api.patch(
      `/admin/operator/${operatorId}/status`
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to update operator status.",
    };
  }
}

export async function updateCentre(centreId, centreData) {
  try {
    const response = await api.patch(
      `/admin/procurementCenter/${centreId}`,
      centreData
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to update procurement centre.",
    };
  }
}

export async function toggleCentreStatus(centreId) {
  try {
    const response = await api.patch(
      `/admin/procurementCenter/${centreId}/status`
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to update procurement centre status.",
    };
  }
}

export async function getDashboardStats() {
  try {
    const response = await api.get("/admin/dashboard/stats");
    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch dashboard stats.",
    };
  }
}

export async function getBookingOverview() {
  try {
    const response = await api.get("/admin/booking/overview");
    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch booking overview.",
    };
  }
}

export async function getProcurementReport(date) {
  try {
    const response = await api.get(
      `/admin/procurement/report?date=${date}`
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch procurement report.",
    };
  }
}

export async function getAdminBookings() {
  try {
    const response = await api.get("/admin/bookings");

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch admin bookings.",
    };
  }
}

export async function getCentreWiseAnalytics() {
  try {
    const response = await api.get("/admin/analytics/centre-wise");
    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch centre-wise analytics.",
    };
  }
}

export default api;