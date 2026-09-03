import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// =========================
// OPERATOR LOGIN
// =========================
export async function loginOperator({
  operatorId,
  password,
}) {
  try {
    const response = await api.post("/operator/login", {
      operatorId,
      password,
    });

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to login as operator.",
    };
  }
}

// =========================
// GET ASSIGNED CENTRE
// =========================
export async function getMyCentre() {
  try {
    const response = await api.get("/operator/my-centre");

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch assigned centre.",
    };
  }
}

export async function createSlot(slotData) {
  try {
    const response = await api.post(
      "/operator/create-slot",
      slotData
    );
    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to create slot.",
    };
  }
}

// =========================
// GET TODAY'S SLOTS
// =========================
export async function getTodaySlots() {
  try {
    const response = await api.get(
      "/operator/today-slots"
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch today's slots.",
    };
  }
}

// =========================
// TODAY OVERVIEW
// =========================
export async function getTodayOverview() {
  try {
    const response = await api.get(
      "/operator/today-overview"
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch today's overview.",
    };
  }
}

export async function getCurrentQueue(slotId) {
  try {
    const response = await api.get(`/operator/slots/${slotId}/queue`);
    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch slot queue.",
    };
  }
}

// CALL NEXT FARMER
// =========================

export async function callNextFarmer(slotId, token = "") {
  try {
    const response = await api.post(
      `/operator/slots/${slotId}/call-next`,
      {
        token,
      }
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to call next farmer.",
    };
  }
}

export async function checkInFarmer(slotId, token) {
  try {
    const response = await api.post(
      `/operator/slots/${slotId}/check-in`,
      {
        token,
      }
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to check-in farmer.",
    };
  }
}

export async function completeCurrentFarmer(slotId, recordedQty) {
  try {
    const response = await api.patch(
      `/operator/slots/${slotId}/complete-current`,
      {
        recordedQty: Number(recordedQty),
      }
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to complete procurement.",
    };
  }
}

export async function markNoShow(slotId, token) {
  try {
    const response = await api.patch(
      `/operator/slots/${slotId}/no-show`,
      {
        token,
      }
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to mark farmer as no-show.",
    };
  }
}

export async function getTodayProcurementSummary() {
  try {
    const response = await api.get(
      "/operator/today-procurement-summary"
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch procurement summary.",
    };
  }
}

export async function logoutOperator() {
  try {
    const response = await api.post(
      "/operator/logout"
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

export default api;