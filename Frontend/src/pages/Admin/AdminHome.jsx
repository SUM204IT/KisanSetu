import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ShieldCheck,
  Users,
  MapPin,
  Plus,
  LogOut,
  ArrowRight,
  RefreshCw,
  FileBarChart,
  ClipboardList,
  Building2,
} from "lucide-react";

import {
  getOperators,
  getCentres,
  getDashboardStats,
  getBookingOverview,
  logoutAdmin,
} from "../../services/admin.auth.api";

import { useAdminAuthContext } from "../../context/admin.auth.context";

const AdminHome = () => {
  const navigate = useNavigate();

  const { admin, setAdmin } = useAdminAuthContext();

  const [operators, setOperators] = useState([]);
  const [centres, setCentres] = useState([]);
  const [stats, setStats] = useState({
    totalFarmers: 0,
    totalOperators: 0,
    activeOperators: 0,
    totalCentres: 0,
    activeCentres: 0,
    inactiveCentres: 0,
  });
  const [bookingOverview, setBookingOverview] = useState({
    totalBookings: 0,
    todayBookings: 0,
    completedBookings: 0,
    pendingBookings: 0,
    waitingBookings: 0,
    cancelledBookings: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // FETCH DASHBOARD DATA
  // =========================

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        operatorsResponse,
        centresResponse,
        statsResponse,
        bookingResponse,
      ] = await Promise.all([
        getOperators(),
        getCentres(),
        getDashboardStats(),
        getBookingOverview(),
      ]);

      // Operators

      if (!operatorsResponse?.success) {
        setError(operatorsResponse?.message || "Unable to fetch operators.");
        return;
      }

      // Centres

      if (!centresResponse?.success) {
        setError(
          centresResponse?.message || "Unable to fetch procurement centres.",
        );
        return;
      }

      if (!statsResponse?.success) {
        setError(statsResponse?.message || "Unable to fetch dashboard stats.");
        return;
      }

      if (!bookingResponse?.success) {
        setError(
          bookingResponse?.message || "Unable to fetch booking overview.",
        );
        return;
      }

      setOperators(operatorsResponse.operators || []);

      setCentres(centresResponse.centres || []);

      setStats(statsResponse.stats || {});

      setBookingOverview(bookingResponse.overview || {});
    } catch (error) {
      console.error("ADMIN DASHBOARD ERROR =>", error);

      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch (error) {
      console.error("ADMIN LOGOUT ERROR =>", error);
    }

    setAdmin(null);
    navigate("/");
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111827] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-700 border-t-[#E3A857] rounded-full animate-spin mx-auto mb-4" />

          <p className="text-[#E3A857]">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      {/* =========================
          NAVBAR
      ========================= */}

      <header className="bg-[#1F2937] border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Brand */}

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E3A857] flex items-center justify-center">
              <ShieldCheck size={22} color="#111827" />
            </div>

            <div>
              <h1
                className="font-semibold text-lg"
                onClick={() => navigate("/")}
              >
                KisanSetu
              </h1>

              <p className="text-xs text-gray-400">Admin Dashboard</p>
            </div>
          </div>

          {/* Right */}

          <div className="flex items-center gap-5">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium">
                {admin?.name || admin?.adminId || "Administrator"}
              </p>

              <p className="text-xs text-gray-500">Administrator</p>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-400 hover:text-[#E3A857] transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* =========================
          MAIN
      ========================= */}

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome */}

        <section className="mb-8">
          <p className="text-gray-500">Administration</p>

          <h2 className="text-3xl font-bold mt-1">
            Welcome, {admin?.name || admin?.adminId || "Admin"} 👋
          </h2>

          <p className="text-gray-400 mt-2">
            Manage operators and procurement centres from one place.
          </p>
        </section>

        {/* Error */}

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 flex items-center justify-between gap-4">
            <p>{error}</p>

            <button
              onClick={fetchDashboardData}
              className="flex items-center gap-2 hover:text-white"
            >
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}

        {/* =========================
    STATS
========================= */}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Total Farmers */}

          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Farmers</p>

                <p className="text-4xl font-bold mt-2 text-[#E3A857]">
                  {stats.totalFarmers}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
                <Users size={24} className="text-[#E3A857]" />
              </div>
            </div>
          </div>

          {/* Total Operators */}

          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Operators</p>

                <p className="text-4xl font-bold mt-2 text-[#E3A857]">
                  {stats.totalOperators}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
                <Users size={24} className="text-[#E3A857]" />
              </div>
            </div>

            <button
              onClick={() => navigate("/admin/operators")}
              className="mt-6 flex items-center gap-2 text-[#E3A857] font-semibold"
            >
              Manage Operators
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Active Operators */}

          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active Operators</p>

                <p className="text-4xl font-bold mt-2 text-green-400">
                  {stats.activeOperators}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
                <Users size={24} className="text-green-400" />
              </div>
            </div>
          </div>

          {/* Total Centres */}

          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Centres</p>

                <p className="text-4xl font-bold mt-2 text-[#E3A857]">
                  {stats.totalCentres}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
                <MapPin size={24} className="text-[#E3A857]" />
              </div>
            </div>

            <button
              onClick={() => navigate("/admin/centres")}
              className="mt-6 flex items-center gap-2 text-[#E3A857] font-semibold"
            >
              Manage Centres
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Active Centres */}

          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active Centres</p>

                <p className="text-4xl font-bold mt-2 text-green-400">
                  {stats.activeCentres}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
                <MapPin size={24} className="text-green-400" />
              </div>
            </div>
          </div>

          {/* Inactive Centres */}

          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Inactive Centres</p>

                <p className="text-4xl font-bold mt-2 text-red-400">
                  {stats.inactiveCentres}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
                <MapPin size={24} className="text-red-400" />
              </div>
            </div>
          </div>
        </section>

        {/* =========================
    BOOKING OVERVIEW
========================= */}

        <section className="mb-8">
          <div className="mb-5">
            <h3 className="text-xl font-semibold">Procurement Overview</h3>

            <p className="text-sm text-gray-500 mt-1">
              Current booking and procurement activity
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Bookings */}

            <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">Total Bookings</p>

              <p className="text-3xl font-bold mt-2 text-[#E3A857]">
                {bookingOverview.totalBookings}
              </p>
            </div>

            {/* Today's Bookings */}

            <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">Today's Bookings</p>

              <p className="text-3xl font-bold mt-2 text-[#E3A857]">
                {bookingOverview.todayBookings}
              </p>
            </div>

            {/* Pending */}

            <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">Pending</p>

              <p className="text-3xl font-bold mt-2 text-yellow-400">
                {bookingOverview.pendingBookings}
              </p>
            </div>

            {/* Waiting */}

            <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">Waiting</p>

              <p className="text-3xl font-bold mt-2 text-orange-400">
                {bookingOverview.waitingBookings}
              </p>
            </div>

            {/* Completed */}

            <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">Completed</p>

              <p className="text-3xl font-bold mt-2 text-green-400">
                {bookingOverview.completedBookings}
              </p>
            </div>

            {/* Cancelled */}

            <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">Cancelled</p>

              <p className="text-3xl font-bold mt-2 text-red-400">
                {bookingOverview.cancelledBookings}
              </p>
            </div>
          </div>
        </section>

        {/* =========================
            QUICK ACTIONS
        ========================= */}

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Create Operator */}

          <button
            onClick={() => navigate("/admin/operators/create")}
            className="bg-[#E3A857] text-[#111827] rounded-2xl p-6 text-left hover:bg-[#efb866] transition"
          >
            <Plus size={26} />

            <h3 className="text-xl font-bold mt-4">Create Operator</h3>

            <p className="text-sm mt-1 opacity-80">
              Register a new procurement centre operator.
            </p>
          </button>

          {/* Create Centre */}

          <button
            onClick={() => navigate("/admin/centres/create")}
            className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6 text-left hover:border-[#E3A857]/50 transition"
          >
            <MapPin size={26} className="text-[#E3A857]" />

            <h3 className="text-xl font-bold mt-4">
              Create Procurement Centre
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Add and configure a new procurement centre.
            </p>
          </button>

          <button
            onClick={() => navigate("/admin/procurement-report")}
            className="flex items-center justify-between w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <div className="flex items-center gap-3">
              <FileBarChart size={20} />
              <div className="text-left">
                <p className="font-semibold text-white">Procurement Report</p>
                <p className="text-sm text-gray-400">
                  View daily crop procurement report
                </p>
              </div>
            </div>

            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => navigate("/admin/bookings")}
            className="flex items-center justify-between w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <div className="flex items-center gap-3">
              <ClipboardList size={20} />

              <div className="text-left">
                <p className="font-semibold text-white">View All Bookings</p>

                <p className="text-sm text-gray-400">
                  View farmer booking details
                </p>
              </div>
            </div>

            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => navigate("/admin/centre-analytics")}
            className="flex items-center w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <div className="flex items-center gap-3 flex-1">
              <Building2 size={20} />

              <div className="text-left">
                <h3 className="font-semibold">Centre Analytics</h3>
                <p className="text-sm text-gray-400">
                  View centre-wise procurement performance
                </p>
              </div>
            </div>

            <ArrowRight size={18} />
          </button>
        </section>

        {/* =========================
            OPERATORS
        ========================= */}

        <section className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xl font-semibold">Operators</h3>

              <p className="text-sm text-gray-500 mt-1">
                Registered procurement operators
              </p>
            </div>

            <button
              onClick={() => navigate("/admin/operators")}
              className="text-[#E3A857] text-sm font-semibold hover:underline"
            >
              View All
            </button>
          </div>

          {operators.length === 0 ? (
            <div className="text-center py-10">
              <Users size={40} className="mx-auto mb-3 text-gray-600" />

              <p className="text-gray-400">No operators registered yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {operators.slice(0, 5).map((operator) => (
                <div
                  key={operator._id}
                  className="border border-gray-700 rounded-xl p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold">
                      {operator.name || operator.operatorId || "Operator"}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {operator.operatorId || operator.mobile || "-"}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      operator.isActive === false
                        ? "bg-red-500/10 text-red-300"
                        : "bg-green-500/10 text-green-300"
                    }`}
                  >
                    {operator.isActive === false ? "Inactive" : "Active"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* =========================
            CENTRES
        ========================= */}

        <section className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xl font-semibold">Procurement Centres</h3>

              <p className="text-sm text-gray-500 mt-1">
                Registered procurement locations
              </p>
            </div>

            <button
              onClick={() => navigate("/admin/centres")}
              className="text-[#E3A857] text-sm font-semibold hover:underline"
            >
              View All
            </button>
          </div>

          {centres.length === 0 ? (
            <div className="text-center py-10">
              <MapPin size={40} className="mx-auto mb-3 text-gray-600" />

              <p className="text-gray-400">No procurement centres yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {centres.slice(0, 4).map((centre) => (
                <div
                  key={centre._id}
                  className="border border-gray-700 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">
                        {centre.name || centre.centreId || "Centre"}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        {centre.village || centre.district || "-"}
                      </p>
                    </div>

                    <MapPin size={18} className="text-[#E3A857]" />
                  </div>

                  <p className="text-xs text-gray-600 mt-3">
                    ID: {centre.centreId || "-"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminHome;
