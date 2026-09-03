import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  Building2,
  Users,
  Clock,
  CheckCircle,
  RefreshCw,
  LogOut,
  CalendarDays,
  Wheat,
  PackageCheck,
  Plus,
} from "lucide-react";

import {
  getMyCentre,
  getTodayOverview,
  getTodaySlots,
  getTodayProcurementSummary,
  createSlot,
} from "../../services/operator.auth.api";

import { useOperatorAuthContext } from "../../context/operator.auth.context";

const OperatorHome = () => {
  const navigate = useNavigate();

  const { centre, operator, logout } = useOperatorAuthContext();

  const [centreData, setCentreData] = useState(centre || null);
  const [overview, setOverview] = useState({
    total: 0,
    checkedIn: 0,
    waiting: 0,
    completed: 0,
  });

  const [slots, setSlots] = useState([]);
  const [procurement, setProcurement] = useState(null);

  const [showCreateSlot, setShowCreateSlot] = useState(false);

const [slotForm, setSlotForm] = useState({
  startTime: "",
  endTime: "",
  capacity: "",
});

const [slotCreating, setSlotCreating] = useState(false);
const [slotMessage, setSlotMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setError("");

      const [
        centreResponse,
        overviewResponse,
        slotsResponse,
        procurementResponse,
      ] = await Promise.all([
        getMyCentre(),
        getTodayOverview(),
        getTodaySlots(),
        getTodayProcurementSummary(),
      ]);

      if (centreResponse?.success) {
        setCentreData(centreResponse.centre);
      }

      if (overviewResponse?.success) {
        setOverview(
          overviewResponse.overview || {
            total: 0,
            checkedIn: 0,
            waiting: 0,
            completed: 0,
          }
        );
      }

      if (slotsResponse?.success) {
        setSlots(slotsResponse.slots || []);
      }

      if (procurementResponse?.success) {
        setProcurement(procurementResponse.summary || null);
      }

      const failedResponses = [
        centreResponse,
        overviewResponse,
        slotsResponse,
        procurementResponse,
      ].filter((response) => response?.success === false);

      if (failedResponses.length === 4) {
        setError(
          failedResponses[0]?.message || "Unable to load dashboard data."
        );
      }
    } catch (err) {
      console.error("OPERATOR DASHBOARD ERROR =>", err);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
  };

  const handleCreateSlot = async (e) => {
  e.preventDefault();

  setSlotMessage("");

  if (
    !slotForm.startTime ||
    !slotForm.endTime ||
    !slotForm.capacity
  ) {
    setSlotMessage("Please fill all slot details.");
    return;
  }

  try {
    setSlotCreating(true);

    const data = await createSlot({
      startTime: slotForm.startTime,
      endTime: slotForm.endTime,
      capacity: Number(slotForm.capacity),
    });

    if (data?.success) {
      setSlotMessage("Slot created successfully.");

      setSlotForm({
        startTime: "",
        endTime: "",
        capacity: "",
      });

      setShowCreateSlot(false);

      // Refresh today's slots
      const slotsResponse = await getTodaySlots();

      if (slotsResponse?.success) {
        setSlots(slotsResponse.slots || []);
      }
    } else {
      setSlotMessage(data?.message || "Unable to create slot.");
    }
  } catch (err) {
    console.error("CREATE SLOT ERROR =>", err);
    setSlotMessage("Unable to create slot.");
  } finally {
    setSlotCreating(false);
  }
};

  const handleLogout = async () => {
  await logout();
  window.location.href = "/";
};

  const getSlotPercentage = (booked, capacity) => {
    if (!capacity) return 0;
    return Math.min((booked / capacity) * 100, 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="animate-spin mx-auto mb-3" size={32} />
          <p className="text-gray-400">Loading operator dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* NAVBAR */}
      <nav className="border-b border-white/10 bg-slate-900/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold" onClick={() => navigate("/")}>KisanSetu</h1>
            <p className="text-sm text-gray-400">Operator Dashboard</p>
          </div>

          <div className="flex items-center gap-4">
            {operator?.name && (
              <div className="hidden sm:block text-right">
                <p className="font-medium">{operator.name}</p>
                <p className="text-xs text-gray-400">Operator</p>
              </div>
            )}

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-2 rounded-lg border border-white/10 hover:bg-white/10 transition disabled:opacity-50"
              title="Refresh"
            >
              <RefreshCw
                size={19}
                className={refreshing ? "animate-spin" : ""}
              />
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 hover:bg-red-500/20 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* ERROR */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300">
            {error}
          </div>
        )}

        {/* ASSIGNED CENTRE */}
        <section className="mb-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Building2 className="text-blue-400" size={28} />
              </div>

              <div className="flex-1">
                <p className="text-sm text-gray-400 mb-1">
                  Assigned Procurement Centre
                </p>

                <h2 className="text-2xl font-bold">
                  {centreData?.name || "Centre not available"}
                </h2>

                {centreData && (
                  <div className="mt-3 text-sm text-gray-400 space-y-1">
                    <p>
                      <span className="text-gray-300">Centre ID:</span>{" "}
                      {centreData.centreId}
                    </p>

                    <p>
                      <span className="text-gray-300">Location:</span>{" "}
                      {centreData.village}, {centreData.district},{" "}
                      {centreData.state}
                    </p>

                    <p>
                      <span className="text-gray-300">Address:</span>{" "}
                      {centreData.address}
                    </p>
                  </div>
                )}
              </div>

              {centreData?.isActive !== undefined && (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    centreData.isActive
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                  }`}
                >
                  {centreData.isActive ? "Active" : "Inactive"}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* TODAY OVERVIEW */}
        <section className="mb-8">
<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
  <div>
    <h2 className="text-xl font-semibold">Today's Overview</h2>
    <p className="text-sm text-gray-400">
      Live procurement activity
    </p>
  </div>

  <div className="flex items-center gap-3">
    <div className="flex items-center gap-2 text-sm text-gray-400">
      <CalendarDays size={17} />

      {new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })}
    </div>

    <button
      onClick={() => navigate("/operator/overview")}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium transition"
    >
      <Clock size={17} />
      View Overview
    </button>
  </div>
</div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* TOTAL */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Bookings</p>
                  <p className="text-3xl font-bold mt-2">
                    {overview.total}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-blue-500/10">
                  <Users className="text-blue-400" size={24} />
                </div>
              </div>
            </div>

            {/* CHECKED IN */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Checked In</p>
                  <p className="text-3xl font-bold mt-2">
                    {overview.checkedIn}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-yellow-500/10">
                  <Clock className="text-yellow-400" size={24} />
                </div>
              </div>
            </div>

            {/* WAITING */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Waiting</p>
                  <p className="text-3xl font-bold mt-2">
                    {overview.waiting}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-orange-500/10">
                  <Clock className="text-orange-400" size={24} />
                </div>
              </div>
            </div>

            {/* COMPLETED */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Completed</p>
                  <p className="text-3xl font-bold mt-2">
                    {overview.completed}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-green-500/10">
                  <CheckCircle className="text-green-400" size={24} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TODAY'S SLOTS */}
<section className="mb-8">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
    <div>
      <h2 className="text-xl font-semibold">Today's Slots</h2>
      <p className="text-sm text-gray-400">
        Slot capacity and booking status
      </p>
    </div>

    <button
      onClick={() => {
        setShowCreateSlot((prev) => !prev);
        setSlotMessage("");
      }}
      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition"
    >
      <Plus size={18} />
      {showCreateSlot ? "Close" : "Create Slot"}
    </button>
  </div>

  {/* CREATE SLOT FORM */}
  {showCreateSlot && (
    <div className="mb-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">
      <div className="flex items-center gap-2 mb-5">
        <Plus size={20} className="text-blue-400" />
        <h3 className="text-lg font-semibold">Create Today's Slot</h3>
      </div>

      <form onSubmit={handleCreateSlot}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* START TIME */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Start Time
            </label>

            <input
              type="time"
              value={slotForm.startTime}
              onChange={(e) =>
                setSlotForm({
                  ...slotForm,
                  startTime: e.target.value,
                })
              }
              className="w-full rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          {/* END TIME */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              End Time
            </label>

            <input
              type="time"
              value={slotForm.endTime}
              onChange={(e) =>
                setSlotForm({
                  ...slotForm,
                  endTime: e.target.value,
                })
              }
              className="w-full rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          {/* CAPACITY */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Capacity
            </label>

            <input
              type="number"
              min="1"
              value={slotForm.capacity}
              onChange={(e) =>
                setSlotForm({
                  ...slotForm,
                  capacity: e.target.value,
                })
              }
              placeholder="e.g. 50"
              className="w-full rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* MESSAGE */}
        {slotMessage && (
          <div
            className={`mt-4 rounded-lg px-4 py-3 text-sm ${
              slotMessage.toLowerCase().includes("success")
                ? "bg-green-500/10 border border-green-500/20 text-green-400"
                : "bg-red-500/10 border border-red-500/20 text-red-400"
            }`}
          >
            {slotMessage}
          </div>
        )}

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <button
            type="submit"
            disabled={slotCreating}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={18} />

            {slotCreating ? "Creating..." : "Create Slot"}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowCreateSlot(false);
              setSlotMessage("");
            }}
            className="px-5 py-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )}

  {/* SLOTS LIST */}

{slots.length === 0 ? (
  <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center">
    <CalendarDays
      size={35}
      className="mx-auto mb-3 text-gray-500"
    />

    <p className="text-gray-300">
      No slots created for today.
    </p>

    <p className="text-sm text-gray-500 mt-1">
      Create a slot to start accepting farmer bookings.
    </p>
  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {slots.map((slot) => {
      const booked = slot.bookedCount || slot.booked || 0;
      const capacity = slot.capacity || 0;
      const percentage = getSlotPercentage(booked, capacity);

      return (
        <div
          key={slot._id}
          onClick={() =>
            navigate(`/operator/slots/${slot._id}`)
          }
          className="rounded-2xl border border-white/10 bg-white/5 p-5 cursor-pointer hover:bg-white/10 hover:border-blue-400/30 transition"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-lg font-semibold">
                {slot.startTime} - {slot.endTime}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Slot capacity: {capacity}
              </p>
            </div>

            <span
              className={`px-2.5 py-1 rounded-full text-xs ${
                slot.status === "full"
                  ? "bg-red-500/10 text-red-400"
                  : slot.status === "closed"
                  ? "bg-gray-500/10 text-gray-400"
                  : "bg-green-500/10 text-green-400"
              }`}
            >
              {slot.status || "open"}
            </span>
          </div>

          <div className="flex items-end justify-between mb-2">
            <span className="text-sm text-gray-400">
              Booked
            </span>

            <span className="font-semibold">
              {booked} / {capacity}
            </span>
          </div>

          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="text-xs text-gray-500 mt-2">
            {Math.max(capacity - booked, 0)} seats remaining
          </p>

          <p className="text-xs text-blue-400 mt-3">
            Click to manage slot →
          </p>
        </div>
      );
    })}
  </div>
)}
</section>

        {/* PROCUREMENT SUMMARY */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">Today's Procurement</h2>
            <p className="text-sm text-gray-400">
              Completed procurement summary
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-green-500/10">
                  <PackageCheck
                    className="text-green-400"
                    size={28}
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    Total Procured
                  </p>
                  <p className="text-3xl font-bold mt-1">
                    {procurement?.totalQty ?? 0}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Total quantity
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-purple-500/10">
                  <Users className="text-purple-400" size={28} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    Completed Farmers
                  </p>
                  <p className="text-3xl font-bold mt-1">
                    {procurement?.totalCompletedFarmers ?? 0}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Farmers processed today
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CROP BREAKDOWN */}
          {procurement?.breakdown?.length > 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-2 mb-5">
                <Wheat size={21} />
                <h3 className="font-semibold">Crop-wise Breakdown</h3>
              </div>

              <div className="space-y-4">
                {procurement.breakdown.map((item) => (
                  <div
                    key={item.crop}
                    className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5"
                  >
                    <div>
                      <p className="font-medium">{item.crop}</p>
                      <p className="text-sm text-gray-400">
                        {item.completedFarmers} farmer
                        {item.completedFarmers !== 1 ? "s" : ""}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold">
                        {item.totalQty}
                      </p>
                      <p className="text-xs text-gray-500">
                        quantity
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center">
              <Wheat
                size={35}
                className="mx-auto mb-3 text-gray-500"
              />
              <p className="text-gray-300">
                No procurement completed today.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Crop-wise data will appear here after farmers are processed.
              </p>
            </div>
          )}
        </section>

      </main>
    </div>
  );
};

export default OperatorHome;