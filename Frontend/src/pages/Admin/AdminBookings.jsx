import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  RefreshCw,
  ShieldCheck,
  ClipboardList,
} from "lucide-react";

import { getAdminBookings } from "../../services/admin.auth.api";

const AdminBookings = () => {
  const navigate = useNavigate();

  const [centreFilter, setCentreFilter] = useState("all");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] = useState("all");
const [cropFilter, setCropFilter] = useState("all");
const [dateFilter, setDateFilter] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminBookings();

      if (!response?.success) {
        setError(response?.message || "Unable to fetch bookings.");
        return;
      }

      setBookings(response.bookings || []);
    } catch (error) {
      console.error("ADMIN BOOKINGS FETCH ERROR =>", error);
      setError("Unable to fetch bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const uniqueCentres = [
  ...new Map(
    bookings
      .filter((booking) => booking.centre?._id)
      .map((booking) => [
        String(booking.centre._id),
        {
          id: String(booking.centre._id),
          name: booking.centre.name,
          centreId: booking.centre.centreId,
        },
      ])
  ).values(),
];

const filteredBookings = bookings.filter((booking) => {
  const searchText = search.toLowerCase().trim();

  const matchesSearch =
    !searchText ||
    booking.farmer?.name?.toLowerCase().includes(searchText) ||
    booking.farmer?.farmerId?.toLowerCase().includes(searchText) ||
    booking.token?.toLowerCase().includes(searchText);

  const matchesStatus =
    statusFilter === "all" ||
    booking.status === statusFilter;

  const matchesCentre =
    centreFilter === "all" ||
    String(booking.centre?._id) === centreFilter;

  const matchesCrop =
    cropFilter === "all" ||
    booking.crop === cropFilter;

  const matchesDate =
  !dateFilter ||
  new Date(booking.date).toISOString().split("T")[0] === dateFilter;

  return (
    matchesSearch &&
    matchesStatus &&
    matchesCentre &&
    matchesCrop &&
    matchesDate
  );
});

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
                <ShieldCheck size={22} />
                <h1 className="text-xl font-bold">
                  Admin Bookings
                </h1>
              </div>

              <p className="text-sm text-gray-400">
                View all farmer procurement bookings
              </p>
            </div>
          </div>

          <button
            onClick={fetchBookings}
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

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-white/10">
            <ClipboardList size={24} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Booking Details
            </h2>

            <p className="text-gray-400">
  Showing {filteredBookings.length} of {bookings.length} bookings
</p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-300">
            {error}
          </div>
        )}


        <div className="mb-6 grid grid-cols-1 md:grid-cols-5 gap-4">
  {/* Search */}
  <div>
    <label className="block text-sm text-gray-400 mb-2">
      Search Booking
    </label>

    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Farmer name, Farmer ID or token..."
      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-white/30"
    />
  </div>

  {/* Status */}
  <div>
    <label className="block text-sm text-gray-400 mb-2">
      Status
    </label>

    <select
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
      className="w-full px-4 py-3 rounded-xl bg-[#1f2937] border border-white/10 text-white outline-none"
    >
      <option value="all">All Status</option>
      <option value="booked">Booked</option>
      <option value="waiting">Waiting</option>
      <option value="called">Called</option>
      <option value="processing">Processing</option>
      <option value="completed">Completed</option>
      <option value="cancelled">Cancelled</option>
      <option value="no_show">No Show</option>
    </select>
  </div>

  <div>
  <label className="block text-sm text-gray-400 mb-2">
    Procurement Centre
  </label>

  <select
    value={centreFilter}
    onChange={(e) => setCentreFilter(e.target.value)}
    className="w-full px-4 py-3 rounded-xl bg-[#1f2937] border border-white/10 text-white outline-none"
  >
    <option value="all">All Centres</option>

    {uniqueCentres.map((centre) => (
      <option key={centre.id} value={centre.id}>
        {centre.name} ({centre.centreId})
      </option>
    ))}
  </select>
</div>

<div>
  <label className="block text-sm text-gray-400 mb-2">
    Crop
  </label>

  <select
    value={cropFilter}
    onChange={(e) => setCropFilter(e.target.value)}
    className="w-full px-4 py-3 rounded-xl bg-[#1f2937] border border-white/10 text-white outline-none"
  >
    <option value="all">All Crops</option>
    <option value="Wheat">Wheat</option>
    <option value="Rice">Rice</option>
    <option value="Other">Other</option>
  </select>
</div>

<div>
  <label className="block text-sm text-gray-400 mb-2">
    Procurement Date
  </label>

  <input
    type="date"
    value={dateFilter}
    onChange={(e) => setDateFilter(e.target.value)}
    className="w-full px-4 py-3 rounded-xl bg-[#1f2937] border border-white/10 text-white outline-none"
  />
</div>
</div>

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-400">
            <RefreshCw size={22} className="animate-spin mr-2" />
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No bookings found.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
            <table className="w-full min-w-[1200px]">
              <thead className="bg-white/10">
                <tr className="text-left text-sm text-gray-300">
                  <th className="px-4 py-4">Farmer</th>
                  <th className="px-4 py-4">Token</th>
                  <th className="px-4 py-4">Centre</th>
                  <th className="px-4 py-4">Crop</th>
                  <th className="px-4 py-4">Expected KG</th>
                  <th className="px-4 py-4">Procured KG</th>
                  <th className="px-4 py-4">Date</th>
                  <th className="px-4 py-4">Slot</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Operator</th>
                </tr>
              </thead>

              <tbody>
  {filteredBookings.map((booking) => (
    <tr
      key={booking._id}
      className="border-t border-white/10 hover:bg-white/5"
    >
      {/* Farmer */}
      <td className="px-4 py-4">
        <div className="font-semibold">
          {booking.farmer?.name || "N/A"}
        </div>
        <div className="text-xs text-gray-400">
          {booking.farmer?.farmerId || "N/A"}
        </div>
      </td>

      {/* Token */}
      <td className="px-4 py-4">
        <span className="font-bold">
          {booking.token || "N/A"}
        </span>
      </td>

      {/* Centre */}
      <td className="px-4 py-4">
        <div className="font-medium">
          {booking.centre?.name || "N/A"}
        </div>
        <div className="text-xs text-gray-400">
          {booking.centre?.centreId || "N/A"}
        </div>
      </td>

      {/* Crop */}
      <td className="px-4 py-4">
        {booking.crop || "N/A"}
      </td>

      {/* Expected KG */}
      <td className="px-4 py-4">
        {booking.expectedQty ?? 0} kg
      </td>

      {/* Procured KG */}
      <td className="px-4 py-4">
        {booking.recordedQty ?? "-"}
        {booking.recordedQty !== null &&
        booking.recordedQty !== undefined
          ? " kg"
          : ""}
      </td>

      {/* Date */}
      <td className="px-4 py-4">
        {booking.date
          ? new Date(booking.date).toLocaleDateString()
          : "N/A"}
      </td>

      {/* Slot */}
      <td className="px-4 py-4">
        {booking.slot
          ? `${booking.slot.startTime} - ${booking.slot.endTime}`
          : "N/A"}
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <span
          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
            booking.status === "completed"
              ? "bg-green-500/10 text-green-300"
              : booking.status === "cancelled"
              ? "bg-red-500/10 text-red-300"
              : booking.status === "processing"
              ? "bg-blue-500/10 text-blue-300"
              : "bg-yellow-500/10 text-yellow-300"
          }`}
        >
          {booking.status || "N/A"}
        </span>
      </td>

      {/* Operator */}
      <td className="px-4 py-4">
        {booking.processedBy?.name || "Not processed"}
      </td>
    </tr>
  ))}

  {filteredBookings.length === 0 && (
    <tr>
      <td
        colSpan="10"
        className="px-4 py-10 text-center text-gray-400"
      >
        No bookings match your search or status filter.
      </td>
    </tr>
  )}
</tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;