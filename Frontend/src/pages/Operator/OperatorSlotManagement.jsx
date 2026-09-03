import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  RefreshCw,
  Users,
  Clock,
  CheckCircle,
  User,
  LogIn,
  Megaphone,
  XCircle,
  PackageCheck,
} from "lucide-react";

import {
  getCurrentQueue,
  checkInFarmer,
  callNextFarmer,
  completeCurrentFarmer,
  markNoShow,
} from "../../services/operator.auth.api";

const OperatorSlotManagement = () => {
  const navigate = useNavigate();
  const { slotId } = useParams();

  const [slot, setSlot] = useState(null);
  const [processing, setProcessing] = useState(null);
  const [waiting, setWaiting] = useState([]);

  const [checkInToken, setCheckInToken] = useState("");
  const [noShowToken, setNoShowToken] = useState("");
  const [recordedQty, setRecordedQty] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchSlotQueue = async () => {
    try {
      setError("");

      const data = await getCurrentQueue(slotId);

      if (data?.success) {
        setSlot(data.slot || null);
        setProcessing(data.processing || null);
        setWaiting(data.waiting || []);
      } else {
        setError(data?.message || "Unable to fetch slot queue.");
      }
    } catch (err) {
      console.error("SLOT MANAGEMENT ERROR =>", err);
      setError("Unable to fetch slot queue.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSlotQueue();
  }, [slotId]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchSlotQueue();
  };

  const showSuccess = (message) => {
    setSuccess(message);
    setError("");

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  const showError = (message) => {
    setError(message);
    setSuccess("");
  };

  // =========================
  // CHECK-IN FARMER
  // =========================

  const handleCheckIn = async (e) => {
    e.preventDefault();

    if (!checkInToken.trim()) {
      showError("Please enter a booking token.");
      return;
    }

    try {
      setActionLoading(true);

      const data = await checkInFarmer(
        slotId,
        checkInToken.trim().toUpperCase()
      );

      if (!data?.success) {
        showError(data?.message || "Unable to check-in farmer.");
        return;
      }

      setCheckInToken("");
      showSuccess("Farmer checked in successfully.");

      await fetchSlotQueue();
    } catch (err) {
      console.error("CHECK-IN ERROR =>", err);
      showError("Unable to check-in farmer.");
    } finally {
      setActionLoading(false);
    }
  };

  // =========================
  // CALL NEXT FARMER
  // =========================

  const handleCallNext = async () => {
    if (processing) {
      showError("Complete the current farmer first.");
      return;
    }

    try {
      setActionLoading(true);

      const data = await callNextFarmer(slotId);

      if (!data?.success) {
        showError(data?.message || "Unable to call next farmer.");
        return;
      }

      showSuccess("Farmer called successfully.");

      await fetchSlotQueue();
    } catch (err) {
      console.error("CALL NEXT ERROR =>", err);
      showError("Unable to call next farmer.");
    } finally {
      setActionLoading(false);
    }
  };

  // =========================
  // COMPLETE PROCUREMENT
  // =========================

  const handleComplete = async (e) => {
    e.preventDefault();

    if (!processing) {
      showError("No farmer is currently being processed.");
      return;
    }

    if (!recordedQty || Number(recordedQty) <= 0) {
      showError("Please enter a valid recorded quantity.");
      return;
    }

    try {
      setActionLoading(true);

      const data = await completeCurrentFarmer(
        slotId,
        recordedQty
      );

      if (!data?.success) {
        showError(
          data?.message || "Unable to complete procurement."
        );
        return;
      }

      setRecordedQty("");
      showSuccess("Procurement completed successfully.");

      await fetchSlotQueue();
    } catch (err) {
      console.error("COMPLETE ERROR =>", err);
      showError("Unable to complete procurement.");
    } finally {
      setActionLoading(false);
    }
  };

  // =========================
  // MARK NO-SHOW
  // =========================

  const handleNoShow = async (e) => {
    e.preventDefault();

    if (!noShowToken.trim()) {
      showError("Please enter a booking token.");
      return;
    }

    try {
      setActionLoading(true);

      const data = await markNoShow(
        slotId,
        noShowToken.trim().toUpperCase()
      );

      if (!data?.success) {
        showError(
          data?.message || "Unable to mark farmer as no-show."
        );
        return;
      }

      setNoShowToken("");
      showSuccess("Farmer marked as no-show successfully.");

      await fetchSlotQueue();
    } catch (err) {
      console.error("NO-SHOW ERROR =>", err);
      showError("Unable to mark farmer as no-show.");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={32}
            className="animate-spin mx-auto mb-3"
          />

          <p className="text-gray-400">
            Loading slot management...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* HEADER */}
      <nav className="border-b border-white/10 bg-slate-900/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-4">

            <button
              onClick={() => navigate("/operator")}
              className="p-2 rounded-lg hover:bg-white/10 transition"
            >
              <ArrowLeft size={21} />
            </button>

            <div>
              <h1 className="text-xl font-bold">
                Slot Management
              </h1>

              <p className="text-sm text-gray-400">
                Manage farmers and queue
              </p>
            </div>

          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing || actionLoading}
            className="p-2 rounded-lg border border-white/10 hover:bg-white/10 transition disabled:opacity-50"
            title="Refresh"
          >
            <RefreshCw
              size={19}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>

        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* ERROR */}
        {error && (
          <div className="mb-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300">
            {error}
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="mb-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-300">
            {success}
          </div>
        )}

        {/* SLOT DETAILS */}
        {slot && (
          <section className="mb-8">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                <div>
                  <p className="text-sm text-gray-400">
                    Selected Slot
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {slot.startTime} - {slot.endTime}
                  </h2>
                </div>

                <span
                  className={`w-fit px-3 py-1.5 rounded-full text-sm font-medium ${
                    slot.status === "full"
                      ? "bg-red-500/10 text-red-400 border border-red-500/20"
                      : "bg-green-500/10 text-green-400 border border-green-500/20"
                  }`}
                >
                  {slot.status || "open"}
                </span>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

                <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                  <p className="text-sm text-gray-400">
                    Capacity
                  </p>

                  <p className="text-2xl font-bold mt-1">
                    {slot.capacity}
                  </p>
                </div>

                <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                  <p className="text-sm text-gray-400">
                    Booked
                  </p>

                  <p className="text-2xl font-bold mt-1">
                    {slot.booked}
                  </p>
                </div>

                <div className="rounded-xl bg-black/20 border border-white/5 p-4">
                  <p className="text-sm text-gray-400">
                    Remaining
                  </p>

                  <p className="text-2xl font-bold mt-1">
                    {slot.remainingSeats}
                  </p>
                </div>

              </div>

            </div>

          </section>
        )}

        {/* ACTIONS */}
        <section className="mb-8">

          <div className="mb-4">
            <h2 className="text-xl font-semibold">
              Slot Actions
            </h2>

            <p className="text-sm text-gray-400">
              Manage farmer check-in and procurement
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

            {/* CHECK-IN */}
            <form
              onSubmit={handleCheckIn}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <LogIn
                    size={20}
                    className="text-green-400"
                  />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Check-In Farmer
                  </h3>

                  <p className="text-xs text-gray-400">
                    Enter booking token
                  </p>
                </div>
              </div>

              <input
                type="text"
                value={checkInToken}
                onChange={(e) =>
                  setCheckInToken(e.target.value)
                }
                placeholder="Example: A001"
                className="w-full rounded-xl bg-black/20 border border-white/10 px-4 py-3 text-white outline-none focus:border-green-400"
              />

              <button
                type="submit"
                disabled={actionLoading}
                className="w-full mt-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 py-3 font-medium hover:bg-green-500/20 transition disabled:opacity-50"
              >
                Check-In
              </button>
            </form>

            {/* CALL NEXT */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Megaphone
                    size={20}
                    className="text-blue-400"
                  />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Call Next Farmer
                  </h3>

                  <p className="text-xs text-gray-400">
                    Call first farmer in queue
                  </p>
                </div>
              </div>

              <button
                onClick={handleCallNext}
                disabled={
                  actionLoading ||
                  !!processing ||
                  waiting.length === 0
                }
                className="w-full rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 py-3 font-medium hover:bg-blue-500/20 transition disabled:opacity-50"
              >
                {processing
                  ? "Farmer Processing..."
                  : waiting.length === 0
                  ? "No Farmers Waiting"
                  : "Call Next Farmer"}
              </button>

            </div>

            {/* NO SHOW */}
            <form
              onSubmit={handleNoShow}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                  <XCircle
                    size={20}
                    className="text-red-400"
                  />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Mark No-Show
                  </h3>

                  <p className="text-xs text-gray-400">
                    Farmer did not arrive
                  </p>
                </div>
              </div>

              <input
                type="text"
                value={noShowToken}
                onChange={(e) =>
                  setNoShowToken(e.target.value)
                }
                placeholder="Booking token"
                className="w-full rounded-xl bg-black/20 border border-white/10 px-4 py-3 text-white outline-none focus:border-red-400"
              />

              <button
                type="submit"
                disabled={actionLoading}
                className="w-full mt-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 py-3 font-medium hover:bg-red-500/20 transition disabled:opacity-50"
              >
                Mark No-Show
              </button>
            </form>

          </div>

        </section>

        {/* CURRENT PROCESSING */}
        <section className="mb-8">

          <div className="mb-4">
            <h2 className="text-xl font-semibold">
              Currently Processing
            </h2>

            <p className="text-sm text-gray-400">
              Farmer currently being processed
            </p>
          </div>

          {processing ? (
            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <User
                      className="text-blue-400"
                      size={28}
                    />
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      Token
                    </p>

                    <p className="text-2xl font-bold">
                      {processing.token}
                    </p>

                    <p className="mt-1">
                      {processing.farmer?.name || "Farmer"}
                    </p>

                    <p className="text-sm text-gray-400">
                      {processing.farmer?.mobile || ""}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                    Crop: {processing.crop || "N/A"}
                    </span>

                    <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                    Expected Qty: {processing.expectedQty ?? 0}
                    </span>
                </div>
                  </div>

                </div>

                <div className="text-sm text-blue-400 font-medium">
                  Processing
                </div>

              </div>

              {/* COMPLETE FORM */}
              <form
                onSubmit={handleComplete}
                className="mt-6 pt-6 border-t border-white/10"
              >
                <div className="flex flex-col md:flex-row gap-3">

                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-2">
                      Recorded Quantity
                    </label>

                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={recordedQty}
                      onChange={(e) =>
                        setRecordedQty(e.target.value)
                      }
                      placeholder="Enter actual quantity"
                      className="w-full rounded-xl bg-black/20 border border-white/10 px-4 py-3 text-white outline-none focus:border-blue-400"
                    />
                  </div>

                  <div className="md:self-end">
                    <button
                      type="submit"
                      disabled={actionLoading}
                      className="w-full md:w-auto rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 px-6 py-3 font-medium hover:bg-blue-500/20 transition disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <PackageCheck size={18} />
                      Complete Procurement
                    </button>
                  </div>

                </div>
              </form>

            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center">

              <Clock
                size={35}
                className="mx-auto mb-3 text-gray-500"
              />

              <p className="text-gray-300">
                No farmer is currently being processed.
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Call the next farmer from the waiting queue.
              </p>

            </div>
          )}

        </section>

        {/* WAITING QUEUE */}
        <section>

          <div className="flex items-center justify-between mb-4">

            <div>
              <h2 className="text-xl font-semibold">
                Waiting Queue
              </h2>

              <p className="text-sm text-gray-400">
                Farmers waiting for procurement
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Users size={18} />
              {waiting.length} waiting
            </div>

          </div>

          {waiting.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center">

              <Users
                size={35}
                className="mx-auto mb-3 text-gray-500"
              />

              <p className="text-gray-300">
                No farmers are waiting.
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Checked-in farmers will appear here.
              </p>

            </div>
          ) : (
            <div className="space-y-3">

              {waiting.map((booking, index) => (
                <div
                  key={booking._id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 font-bold">
                        {index + 1}
                      </div>

                      <div>
                        <p className="text-lg font-semibold">
                          Token: {booking.token}
                        </p>

                        <p className="text-gray-300">
                          {booking.farmer?.name || "Farmer"}
                        </p>

                        <p className="text-sm text-gray-400">
                          {booking.farmer?.mobile || ""}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                            Crop: {booking.crop || "N/A"}
                          </span>

                          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                            Expected Qty: {booking.expectedQty ?? 0}
                          </span>
                        </div>
                      </div>

                    </div>

                    <div className="text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <Clock size={16} />

                        {booking.checkInAt
                          ? new Date(
                              booking.checkInAt
                            ).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "Check-in time unavailable"}
                      </div>
                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  );
};

export default OperatorSlotManagement;