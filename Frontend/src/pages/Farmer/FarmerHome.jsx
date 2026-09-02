import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  User,
  MapPin,
  CalendarCheck,
  LogOut,
  Sprout,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

import {
  getFarmerProfile,
  getFarmerCentres,
  getFarmerBookings,
} from "../../services/farmer.auth.api";

import { useFarmerAuthContext } from "../../context/farmer.auth.context";

const FarmerHome = () => {
  const navigate = useNavigate();

  const { farmer, setFarmer, logout } = useFarmerAuthContext();

  const [profile, setProfile] = useState(farmer || null);
  const [centres, setCentres] = useState([]);
  const [bookings, setBookings] = useState([]);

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
        profileResponse,
        centresResponse,
        bookingsResponse,
      ] = await Promise.all([
        getFarmerProfile(),
        getFarmerCentres(),
        getFarmerBookings(),
      ]);

      // Profile
      if (!profileResponse?.success) {
        setError(
          profileResponse?.message ||
            "Unable to fetch farmer profile."
        );
        return;
      }

      // Centres
      if (!centresResponse?.success) {
        setError(
          centresResponse?.message ||
            "Unable to fetch procurement centres."
        );
        return;
      }

      // Bookings
      if (!bookingsResponse?.success) {
        setError(
          bookingsResponse?.message ||
            "Unable to fetch bookings."
        );
        return;
      }

      setProfile(profileResponse.farmer);
      setFarmer(profileResponse.farmer);

      setCentres(centresResponse.centres || []);
      setBookings(bookingsResponse.bookings || []);
    } catch (error) {
      console.error(
        "FARMER DASHBOARD ERROR =>",
        error
      );

      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOAD DASHBOARD
  // =========================

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("LOGOUT ERROR =>", error);
    }

    navigate("/");
  };

  // =========================
  // LOADING SCREEN
  // =========================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#16281C] flex items-center justify-center">
        <div className="text-center">

          <div className="w-12 h-12 border-4 border-[#2C4633] border-t-[#E3A857] rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-[#E3A857] text-lg">
            Loading dashboard...
          </p>

        </div>
      </div>
    );
  }

  // =========================
  // DASHBOARD
  // =========================

  return (
    <div className="min-h-screen bg-[#16281C] text-[#F7F3E9]">

      {/* =========================
          NAVBAR
      ========================= */}

      <header className="border-b border-[#2C4633] bg-[#1A2C20]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-[#E3A857] flex items-center justify-center">
              <Sprout
                size={22}
                color="#16281C"
              />
            </div>

            <div>
              <h1 className="font-semibold text-lg">
                KisanSetu
              </h1>

              <p className="text-xs text-[#8FA48C]">
                Farmer Dashboard
              </p>
            </div>

          </div>

          {/* Logout */}

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-[#B9C2AE] hover:text-[#E3A857] transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </header>

      {/* =========================
          MAIN
      ========================= */}

      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Error */}

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 flex items-center justify-between gap-4">

            <p>{error}</p>

            <button
              onClick={fetchDashboardData}
              className="flex items-center gap-2 text-red-300 hover:text-white"
            >
              <RefreshCw size={16} />
              Retry
            </button>

          </div>
        )}

        {/* =========================
            WELCOME
        ========================= */}

        <section className="mb-8">

          <p className="text-[#8FA48C]">
            Welcome back,
          </p>

          <h2 className="text-3xl font-semibold mt-1">
            {profile?.name || farmer?.name || "Farmer"} 👋
          </h2>

          <p className="text-[#B9C2AE] mt-2">
            Manage your procurement slots and track
            your bookings.
          </p>

        </section>

        {/* =========================
            PROFILE CARD
        ========================= */}

        <section className="mb-8">

          <div className="bg-[#1E3524] border border-[#2C4633] rounded-2xl p-6">

            <div className="flex items-center gap-3 mb-5">

              <div className="w-10 h-10 rounded-lg bg-[#16281C] flex items-center justify-center">
                <User
                  size={20}
                  color="#E3A857"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  My Profile
                </h3>

                <p className="text-sm text-[#8FA48C]">
                  Farmer information
                </p>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {/* Farmer ID */}

              <div>
                <p className="text-xs text-[#8FA48C]">
                  Farmer ID
                </p>

                <p className="mt-1 font-medium">
                  {profile?.farmerId || "-"}
                </p>
              </div>

              {/* Mobile */}

              <div>
                <p className="text-xs text-[#8FA48C]">
                  Mobile
                </p>

                <p className="mt-1 font-medium">
                  {profile?.mobile || "-"}
                </p>
              </div>

              {/* Village */}

              <div>
                <p className="text-xs text-[#8FA48C]">
                  Village
                </p>

                <p className="mt-1 font-medium">
                  {profile?.village || "-"}
                </p>
              </div>

              {/* District */}

              <div>
                <p className="text-xs text-[#8FA48C]">
                  District
                </p>

                <p className="mt-1 font-medium">
                  {profile?.district || "-"}
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* =========================
            QUICK ACTIONS
        ========================= */}

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          {/* PROCUREMENT CENTRES */}

          <div className="bg-[#1E3524] border border-[#2C4633] rounded-2xl p-6 hover:border-[#E3A857]/40 transition">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-10 h-10 rounded-lg bg-[#16281C] flex items-center justify-center">
                <MapPin
                  size={20}
                  color="#E3A857"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  Procurement Centres
                </h3>

                <p className="text-sm text-[#8FA48C]">
                  Find a centre and book a slot
                </p>
              </div>

            </div>

            <p className="text-3xl font-semibold text-[#E3A857]">
              {centres.length}
            </p>

            <p className="text-sm text-[#B9C2AE] mt-1">
              Active centres available
            </p>

            <button
              onClick={() =>
                navigate("/farmer/centres")
              }
              className="mt-5 flex items-center gap-2 text-[#E3A857] font-semibold hover:gap-3 transition-all"
            >
              View Centres
              <ArrowRight size={17} />
            </button>

          </div>

          {/* MY BOOKINGS */}

          <div className="bg-[#1E3524] border border-[#2C4633] rounded-2xl p-6 hover:border-[#E3A857]/40 transition">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-10 h-10 rounded-lg bg-[#16281C] flex items-center justify-center">
                <CalendarCheck
                  size={20}
                  color="#E3A857"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  My Bookings
                </h3>

                <p className="text-sm text-[#8FA48C]">
                  Track your procurement bookings
                </p>
              </div>

            </div>

            <p className="text-3xl font-semibold text-[#E3A857]">
              {bookings.length}
            </p>

            <p className="text-sm text-[#B9C2AE] mt-1">
              Total bookings
            </p>

            <button
              onClick={() =>
                navigate("/farmer/bookings")
              }
              className="mt-5 flex items-center gap-2 text-[#E3A857] font-semibold hover:gap-3 transition-all"
            >
              View Bookings
              <ArrowRight size={17} />
            </button>

          </div>

        </section>

        {/* =========================
            RECENT BOOKINGS
        ========================= */}

        <section className="bg-[#1E3524] border border-[#2C4633] rounded-2xl p-6">

          <div className="flex items-center justify-between mb-5">

            <div>
              <h3 className="text-xl font-semibold">
                Recent Bookings
              </h3>

              <p className="text-sm text-[#8FA48C] mt-1">
                Your latest procurement bookings
              </p>
            </div>

            {bookings.length > 0 && (
              <button
                onClick={() =>
                  navigate("/farmer/bookings")
                }
                className="text-[#E3A857] text-sm font-semibold hover:underline"
              >
                View All
              </button>
            )}

          </div>

          {/* NO BOOKINGS */}

          {bookings.length === 0 ? (

            <div className="text-center py-10">

              <CalendarCheck
                size={40}
                className="mx-auto mb-3 text-[#5C6E60]"
              />

              <p className="text-[#B9C2AE]">
                No bookings yet.
              </p>

              <button
                onClick={() =>
                  navigate("/farmer/centres")
                }
                className="mt-4 text-[#E3A857] font-semibold hover:underline"
              >
                Book Your First Slot
              </button>

            </div>

          ) : (

            /* BOOKINGS */

            <div className="space-y-3">

              {bookings
                .slice(0, 3)
                .map((booking) => (

                  <div
                    key={booking._id}
                    className="border border-[#2C4633] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-[#243D2A] transition"
                  >

                    {/* Booking Info */}

                    <div>

                      <p className="font-semibold">
                        Token: {booking.token}
                      </p>

                      <p className="text-sm text-[#8FA48C] mt-1">
                        {booking.centre?.name ||
                          "Centre"}
                      </p>

                      <p className="text-sm text-[#B9C2AE] mt-1">
                        {booking.slot?.startTime ||
                          "--:--"}{" "}
                        -{" "}
                        {booking.slot?.endTime ||
                          "--:--"}
                      </p>

                    </div>

                    {/* Status */}

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold w-fit capitalize ${
                        booking.status ===
                        "completed"
                          ? "bg-green-500/10 text-green-300"
                          : booking.status ===
                            "cancelled"
                          ? "bg-red-500/10 text-red-300"
                          : booking.status ===
                            "processing"
                          ? "bg-blue-500/10 text-blue-300"
                          : booking.status ===
                            "called"
                          ? "bg-purple-500/10 text-purple-300"
                          : "bg-[#E3A857]/10 text-[#E3A857]"
                      }`}
                    >
                      {booking.status}
                    </span>

                  </div>

                ))}

            </div>

          )}

        </section>

      </main>
    </div>
  );
};

export default FarmerHome;