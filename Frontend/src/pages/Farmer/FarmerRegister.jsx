import React, { useState } from "react";
import { useNavigate } from "react-router";

import { useFarmerAuthContext } from "../../context/farmer.auth.context";

const FarmerRegister = () => {
  const navigate = useNavigate();

  const { register } = useFarmerAuthContext();

  const [formData, setFormData] = useState({
    farmerId: "",
    name: "",
    mobile: "",
    village: "",
    district: "",
    state: "",
    password: "",
    confirmPassword: "",
    preferredLanguage: "hindi",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ===============================
  // HANDLE INPUT CHANGE
  // ===============================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ===============================
  // SUBMIT REGISTRATION
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Required field validation
    if (
      !formData.farmerId.trim() ||
      !formData.name.trim() ||
      !formData.mobile.trim() ||
      !formData.village.trim() ||
      !formData.district.trim() ||
      !formData.state.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill all required fields.");
      return;
    }

    // Mobile validation
    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Password validation
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Confirm password
    if (
      formData.password !==
      formData.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Context ke through backend call
      const data = await register(formData);

      if (!data?.success) {
        setError(
          data?.message ||
            "Registration failed."
        );
        return;
      }

      setSuccess(
        "Farmer registered successfully. Redirecting to login..."
      );

      // Login page par redirect
      setTimeout(() => {
        navigate("/farmer/login");
      }, 1200);
    } catch (error) {
      console.error(
        "FARMER REGISTER ERROR =>",
        error
      );

      setError(
        "Unable to connect to server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#16281C] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-2xl bg-[#1E3524] border border-[#2C4633] rounded-2xl p-8">

        {/* ===============================
            HEADING
        =============================== */}
        <div className="text-center mb-8">

          <div className="text-4xl mb-3">
            🌾
          </div>

          <h1 className="text-3xl font-semibold text-[#F7F3E9]">
            Farmer Registration
          </h1>

          <p className="text-[#B9C2AE] mt-2">
            Create your KisanSetu account
          </p>

        </div>

        {/* ===============================
            ERROR
        =============================== */}
        {error && (
          <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* ===============================
            SUCCESS
        =============================== */}
        {success && (
          <div className="mb-5 p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-300 text-sm">
            {success}
          </div>
        )}

        {/* ===============================
            FORM
        =============================== */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Farmer ID + Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block text-[#D8DDD1] mb-2">
                Farmer ID *
              </label>

              <input
                type="text"
                name="farmerId"
                value={formData.farmerId}
                onChange={handleChange}
                placeholder="Enter Farmer ID"
                className="input"
              />
            </div>

            <div>
              <label className="block text-[#D8DDD1] mb-2">
                Full Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="input"
              />
            </div>

          </div>

          {/* Mobile */}
          <div>
            <label className="block text-[#D8DDD1] mb-2">
              Mobile Number *
            </label>

            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              maxLength={10}
              inputMode="numeric"
              className="input"
            />
          </div>

          {/* Village + District */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block text-[#D8DDD1] mb-2">
                Village *
              </label>

              <input
                type="text"
                name="village"
                value={formData.village}
                onChange={handleChange}
                placeholder="Enter village"
                className="input"
              />
            </div>

            <div>
              <label className="block text-[#D8DDD1] mb-2">
                District *
              </label>

              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                placeholder="Enter district"
                className="input"
              />
            </div>

          </div>

          {/* State */}
          <div>
            <label className="block text-[#D8DDD1] mb-2">
              State *
            </label>

            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter state"
              className="input"
            />
          </div>

          {/* Password + Confirm Password */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block text-[#D8DDD1] mb-2">
                Password *
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                className="input"
              />
            </div>

            <div>
              <label className="block text-[#D8DDD1] mb-2">
                Confirm Password *
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="input"
              />
            </div>

          </div>

          {/* Preferred Language */}
          <div>
            <label className="block text-[#D8DDD1] mb-2">
              Preferred Language
            </label>

            <select
              name="preferredLanguage"
              value={formData.preferredLanguage}
              onChange={handleChange}
              className="input"
            >
              <option value="hindi">
                Hindi
              </option>

              <option value="english">
                English
              </option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-[#E3A857] text-[#16281C] font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? "Registering..."
              : "Register"}
          </button>

        </form>

        {/* ===============================
            LOGIN LINK
        =============================== */}
        <div className="text-center mt-6">

          <p className="text-[#8FA48C] text-sm">
            Already have an account?
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/farmer/login")
            }
            className="mt-1 text-[#E3A857] font-semibold hover:underline"
          >
            Login as Farmer
          </button>

        </div>

        {/* ===============================
            INPUT STYLING
        =============================== */}
        <style>{`
          .input {
            width: 100%;
            padding: 12px 16px;
            border-radius: 8px;
            background: #16281C;
            border: 1px solid #3A4E3F;
            color: white;
            outline: none;
          }

          .input:focus {
            border-color: #E3A857;
            box-shadow: 0 0 0 1px #E3A857;
          }

          .input::placeholder {
            color: #718174;
          }

          select.input option {
            background: #16281C;
            color: white;
          }
        `}</style>

      </div>
    </div>
  );
};

export default FarmerRegister;