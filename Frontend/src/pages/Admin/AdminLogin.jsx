import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  ShieldCheck,
  Lock,
  ArrowRight,
} from "lucide-react";

import { useAdminAuthContext } from "../../context/admin.auth.context";

const AdminLogin = () => {
  const navigate = useNavigate();

  const { login, loading } = useAdminAuthContext();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // HANDLE LOGIN
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Validate
    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    // Login
    const data = await login(formData);

    if (!data?.success) {
      setError(
        data?.message || "Login failed."
      );
      return;
    }

    // Login successful
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-[#111827] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* =========================
            LOGO
        ========================= */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#E3A857] flex items-center justify-center">
            <ShieldCheck
              size={34}
              color="#111827"
            />
          </div>

          <h1 className="text-3xl font-bold text-white mt-5" onClick={() => navigate("/")}>
            KisanSetu
          </h1>

          <p className="text-gray-400 mt-1">
            Administration Portal
          </p>
        </div>

        {/* =========================
            LOGIN CARD
        ========================= */}
        <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-8 shadow-xl">

          <h2 className="text-2xl font-semibold text-white">
            Admin Login
          </h2>

          <p className="text-gray-400 text-sm mt-1 mb-6">
            Sign in to manage the procurement system.
          </p>

          {/* =========================
              ERROR
          ========================= */}
          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* =========================
                EMAIL
            ========================= */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Admin Email
              </label>

              <div className="relative">
                <ShieldCheck
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter admin email"
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#111827] border border-gray-600 text-white placeholder-gray-500 outline-none focus:border-[#E3A857] transition"
                />
              </div>
            </div>

            {/* =========================
                PASSWORD
            ========================= */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#111827] border border-gray-600 text-white placeholder-gray-500 outline-none focus:border-[#E3A857] transition"
                />
              </div>
            </div>

            {/* =========================
                LOGIN BUTTON
            ========================= */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-[#E3A857] text-[#111827] font-semibold flex items-center justify-center gap-2 hover:bg-[#efb866] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}

              {!loading && (
                <ArrowRight size={18} />
              )}
            </button>

          </form>

          {/* =========================
              BACK
          ========================= */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full mt-5 text-sm text-gray-400 hover:text-white transition"
          >
            ← Back to Home
          </button>

        </div>
      </div>
    </div>
  );
};

export default AdminLogin;