import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  RefreshCw,
  Building2,
  ClipboardList,
  CheckCircle,
  Clock3,
  XCircle,
  Wheat,
  Scale,
} from "lucide-react";
import { getCentreWiseAnalytics } from "../../services/admin.auth.api";

const AdminCentreAnalytics = () => {
  const navigate = useNavigate();

  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getCentreWiseAnalytics();

      if (!response?.success) {
        setError(
          response?.message || "Unable to fetch centre analytics."
        );
        return;
      }

      setAnalytics(response.analytics || []);
    } catch (error) {
      console.error("CENTRE ANALYTICS FETCH ERROR =>", error);
      setError("Unable to fetch centre analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      {/* Navbar */}
      <div className="border-b border-white/10 bg-[#111827]/95">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin")}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <Building2 size={22} />
                <h1 className="text-xl font-bold">
                  Centre-wise Analytics
                </h1>
              </div>

              <p className="text-sm text-gray-400">
                Monitor procurement performance centre by centre
              </p>
            </div>
          </div>

          <button
            onClick={fetchAnalytics}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 transition disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-white/10">
            <Building2 size={24} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Procurement Centre Performance
            </h2>

            <p className="text-gray-400">
              {analytics.length} centre
              {analytics.length !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-300">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-400">
            <RefreshCw size={22} className="animate-spin mr-2" />
            Loading centre analytics...
          </div>
        ) : analytics.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No centre analytics available.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {analytics.map((centre) => (
              <div
                key={centre.centreId}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                {/* Centre Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold">
                      {centre.centreName}
                    </h3>

                    <p className="text-sm text-gray-400 mt-1">
                      {centre.centreId}
                    </p>

                    <p className="text-sm text-gray-400">
                      {centre.village}, {centre.district}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-white/10">
                    <Building2 size={22} />
                  </div>
                </div>

                {/* Booking Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <ClipboardList
                      size={18}
                      className="mb-2"
                    />
                    <p className="text-xs text-gray-400">
                      Total
                    </p>
                    <p className="text-xl font-bold">
                      {centre.totalBookings}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <CheckCircle
                      size={18}
                      className="mb-2"
                    />
                    <p className="text-xs text-gray-400">
                      Completed
                    </p>
                    <p className="text-xl font-bold">
                      {centre.completedBookings}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <Clock3 size={18} className="mb-2" />
                    <p className="text-xs text-gray-400">
                      Pending
                    </p>
                    <p className="text-xl font-bold">
                      {centre.pendingBookings}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <XCircle size={18} className="mb-2" />
                    <p className="text-xs text-gray-400">
                      Cancelled
                    </p>
                    <p className="text-xl font-bold">
                      {centre.cancelledBookings}
                    </p>
                  </div>
                </div>

                {/* Quantity Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Wheat size={18} />
                      <p className="text-sm text-gray-400">
                        Expected Quantity
                      </p>
                    </div>

                    <p className="text-2xl font-bold">
                      {centre.totalExpectedQty ?? 0} KG
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Scale size={18} />
                      <p className="text-sm text-gray-400">
                        Procured Quantity
                      </p>
                    </div>

                    <p className="text-2xl font-bold">
                      {centre.totalProcuredQty ?? 0} KG
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCentreAnalytics;