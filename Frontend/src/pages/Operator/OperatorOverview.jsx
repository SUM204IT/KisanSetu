import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  RefreshCw,
  Users,
  UserCheck,
  Clock,
  LoaderCircle,
  CheckCircle,
  UserX,
  XCircle,
} from "lucide-react";

import { getTodayOverview } from "../../services/operator.auth.api";

const OperatorOverview = () => {
  const navigate = useNavigate();

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // ---------------------------------------
  // Fetch overview
  // ---------------------------------------
  const fetchOverview = async () => {
    try {
      setError("");

      const data = await getTodayOverview();

      if (data?.success) {
        setOverview(data.overview || {});
      } else {
        setError(data?.message || "Unable to fetch today's overview.");
      }
    } catch (err) {
      console.error("OPERATOR OVERVIEW ERROR =>", err);
      setError("Unable to fetch today's overview.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ---------------------------------------
  // Initial load
  // ---------------------------------------
  useEffect(() => {
    fetchOverview();
  }, []);

  // ---------------------------------------
  // Refresh
  // ---------------------------------------
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchOverview();
  };

  // ---------------------------------------
  // Overview cards
  // ---------------------------------------
  const cards = [
    {
      title: "Total Bookings",
      value: overview?.total ?? 0,
      icon: Users,
      description: "Today's total bookings",
    },
    {
      title: "Checked In",
      value: overview?.checkedIn ?? 0,
      icon: UserCheck,
      description: "Farmers checked in",
    },
    {
      title: "Waiting",
      value: overview?.waiting ?? 0,
      icon: Clock,
      description: "Farmers waiting",
    },
    {
      title: "Processing",
      value: overview?.processing ?? 0,
      icon: LoaderCircle,
      description: "Currently processing",
    },
    {
      title: "Completed",
      value: overview?.completed ?? 0,
      icon: CheckCircle,
      description: "Procurement completed",
    },
    {
      title: "No Show",
      value: overview?.noShow ?? 0,
      icon: UserX,
      description: "Farmers marked no-show",
    },
    {
      title: "Cancelled",
      value: overview?.cancelled ?? 0,
      icon: XCircle,
      description: "Cancelled bookings",
    },
  ];

  // ---------------------------------------
  // Loading screen
  // ---------------------------------------
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4" />

          <p className="text-gray-400">
            Loading today's overview...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* ---------------------------------------
          Header
      --------------------------------------- */}
      <header className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">

          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-4">

              <button
                onClick={() => navigate("/operator")}
                className="p-2 rounded-lg hover:bg-white/10 transition"
              >
                <ArrowLeft size={22} />
              </button>

              <div>
                <h1 className="text-2xl font-bold">
                  Today Overview
                </h1>

                <p className="text-sm text-slate-400 mt-1">
                  Procurement centre daily summary
                </p>
              </div>

            </div>

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition disabled:opacity-50"
            >
              <RefreshCw
                size={18}
                className={refreshing ? "animate-spin" : ""}
              />

              <span className="hidden sm:inline">
                Refresh
              </span>
            </button>

          </div>

        </div>
      </header>

      {/* ---------------------------------------
          Main content
      --------------------------------------- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
            {error}
          </div>
        )}

        {/* Date */}
        <div className="mb-6">
          <p className="text-sm text-slate-500">
            Today's procurement activity
          </p>

          <h2 className="text-xl font-bold text-slate-900">
            Daily Statistics
          </h2>
        </div>

        {/* ---------------------------------------
            Overview cards
        --------------------------------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
              >
                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <p className="text-3xl font-bold text-slate-900 mt-2">
                      {card.value}
                    </p>
                  </div>

                  <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Icon
                      size={22}
                      className="text-slate-700"
                    />
                  </div>

                </div>

                <p className="text-xs text-slate-400 mt-4">
                  {card.description}
                </p>
              </div>
            );
          })}

        </div>

        {/* ---------------------------------------
            Summary section
        --------------------------------------- */}
        <div className="mt-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <h3 className="text-lg font-bold text-slate-900">
            Quick Summary
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-5">

            <div>
              <p className="text-sm text-slate-500">
                Waiting Farmers
              </p>

              <p className="text-2xl font-bold text-slate-900 mt-1">
                {overview?.waiting ?? 0}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Currently Processing
              </p>

              <p className="text-2xl font-bold text-slate-900 mt-1">
                {overview?.processing ?? 0}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Completed Today
              </p>

              <p className="text-2xl font-bold text-slate-900 mt-1">
                {overview?.completed ?? 0}
              </p>
            </div>

          </div>

        </div>

      </main>
    </div>
  );
};

export default OperatorOverview;

