import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// =========================
// FARMER REGISTER
// =========================
export async function registerFarmer({
  farmerId,
  name,
  mobile,
  village,
  district,
  state,
  password,
  confirmPassword,
  preferredLanguage,
}) {
  try {
    const response = await api.post("/farmer/register", {
      farmerId,
      name,
      mobile,
      village,
      district,
      state,
      password,
      confirmPassword,
      preferredLanguage,
    });

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Something went wrong. Please try again.",
    };
  }
}

// =========================
// FARMER LOGIN
// =========================
export async function loginFarmer({ farmerId, password }) {
  try {
    const response = await api.post("/farmer/login", {
      farmerId,
      password,
    });

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Something went wrong. Please try again.",
    };
  }
}

// =========================
// GET FARMER PROFILE
// =========================
export async function getFarmerProfile() {
  try {
    const response = await api.get("/farmer/profile");

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch farmer profile.",
    };
  }
}

// =========================
// GET CENTRES
// =========================
export async function getFarmerCentres() {
  try {
    const response = await api.get("/farmer/centres");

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

// =========================
// GET SLOTS
// =========================
export async function getFarmerSlots(centreId) {
  try {
    const response = await api.get(`/farmer/slots/${centreId}`);

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch available slots.",
    };
  }
}

// =========================
// BOOK SLOT
// =========================
export async function bookFarmerSlot({
  slotId,
  crop,
  expectedQty,
}) {
  try {
    const response = await api.post(
      `/farmer/book-slot/${slotId}`,
      {
        crop,
        expectedQty: Number(expectedQty),
      }
    );

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to book slot.",
    };
  }
}

// =========================
// GET MY BOOKINGS
// =========================
export async function getFarmerBookings() {
  try {
    const response = await api.get("/farmer/my-bookings");

    return response.data;
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Unable to fetch bookings.",
    };
  }
}

// =========================
// LOGOUT
// =========================
export async function logoutFarmer() {
  try {
    const response = await api.post("/farmer/logout");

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