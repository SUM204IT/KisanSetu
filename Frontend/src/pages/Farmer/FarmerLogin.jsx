import React, { useState } from "react";
import { useNavigate } from "react-router";

import { useFarmerAuthContext } from "../../context/farmer.auth.context";

const FarmerLogin = () => {
  const navigate = useNavigate();

  const { login } = useFarmerAuthContext();

  const [formData, setFormData] = useState({
    farmerId: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.farmerId || !formData.password) {
      setError("Please enter farmer ID and password.");
      return;
    }

    try {
      setLoading(true);

      const data = await login(formData);

      if (!data?.success) {
        setError(data?.message || "Login failed.");
        return;
      }

      navigate("/farmer");
    } catch (error) {
      console.error("FARMER LOGIN ERROR =>", error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <div className="text-center mb-8">
          <div className="text-4xl mb-3">🌾</div>

          <h1 className="text-3xl font-bold text-[#17263A]">
            Farmer Login
          </h1>

          <p className="text-gray-500 mt-2">
            Login to manage your procurement bookings
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 border border-red-200 text-red-600 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Farmer ID
            </label>

            <input
              type="text"
              name="farmerId"
              value={formData.farmerId}
              onChange={handleChange}
              placeholder="Enter Farmer ID"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-[#E7A33E]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-[#E7A33E]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#17263A] text-white py-3.5 rounded-xl font-semibold hover:bg-[#24384F] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            Don't have an account?
          </p>

          <button
            onClick={() => navigate("/farmer/register")}
            className="mt-2 text-[#C77C19] font-semibold hover:underline"
          >
            Register as Farmer
          </button>
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full mt-5 text-sm text-gray-500 hover:text-gray-800"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default FarmerLogin;