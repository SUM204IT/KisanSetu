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

// =========================
// CREATE SLOT
// =========================
export async function createSlot(slotData) {
  try {
    const response = await api.post(
      "/operator/slots",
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

// =========================
// CURRENT QUEUE
// =========================
export async function getCurrentQueue() {
  try {
    const response = await api.get(
      "/operator/current-queue"
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch current queue.",
    };
  }
}

// =========================
// CALL NEXT FARMER
// =========================
export async function callNextFarmer() {
  try {
    const response = await api.post(
      "/operator/call-next"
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

// =========================
// CHECK-IN FARMER
// =========================
export async function checkInFarmer(bookingId) {
  try {
    const response = await api.post(
      "/operator/check-in",
      {
        bookingId,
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

// =========================
// COMPLETE CURRENT FARMER
// =========================
export async function completeCurrentFarmer({
  bookingId,
  recordedQty,
}) {
  try {
    const response = await api.post(
      "/operator/complete",
      {
        bookingId,
        recordedQty:
          recordedQty !== undefined
            ? Number(recordedQty)
            : undefined,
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

// =========================
// PROCUREMENT SUMMARY
// =========================
export async function getTodayProcurementSummary() {
  try {
    const response = await api.get(
      "/operator/procurement-summary"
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

// =========================
// LOGOUT
// =========================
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