import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const FarmerSlots = () => {
  const { centreId } = useParams();
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSlots();
  }, [centreId]);

  const fetchSlots = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/farmer/slots/${centreId}`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to fetch slots.");
        return;
      }

      setSlots(data.slots || []);
    } catch (error) {
      console.error("GET SLOTS ERROR =>", error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const getRemainingSeats = (slot) => {
    return slot.capacity - slot.bookedCount;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#061b14] text-white flex items-center justify-center">
        <p className="text-lg">Loading slots...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#061b14] text-white p-6">

      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => navigate("/farmer/centres")}
          className="mb-6 text-green-300 hover:text-white"
        >
          ← Back to Centres
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Available Slots
          </h1>

          <p className="text-gray-400 mt-2">
            Select a suitable time slot for procurement.
          </p>
        </div>

        {error && (
          <div className="bg-red-900/40 border border-red-500 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        {slots.length === 0 ? (
          <div className="bg-[#0d2b21] border border-green-900 rounded-2xl p-8 text-center">
            <p className="text-gray-300">
              No slots available for today.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

            {slots.map((slot) => {
              const remaining = getRemainingSeats(slot);
              const isFull =
                slot.status === "full" || remaining <= 0;

              return (
                <div
                  key={slot._id}
                  className="bg-[#0d2b21] border border-green-900 rounded-2xl p-5"
                >

                  <div className="flex justify-between items-start mb-4">

                    <div>
                      <p className="text-sm text-gray-400">
                        Date
                      </p>

                      <p className="font-semibold">
                        {new Date(slot.date).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        isFull
                          ? "bg-red-900/50 text-red-300"
                          : "bg-green-900/50 text-green-300"
                      }`}
                    >
                      {isFull ? "Full" : "Available"}
                    </span>

                  </div>

                  <div className="mb-5">

                    <p className="text-sm text-gray-400">
                      Time
                    </p>

                    <p className="text-xl font-bold text-green-300">
                      {slot.startTime} - {slot.endTime}
                    </p>

                  </div>

                  <div className="mb-5">

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">
                        Booked
                      </span>

                      <span>
                        {slot.bookedCount} / {slot.capacity}
                      </span>
                    </div>

                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${Math.min(
                            (slot.bookedCount / slot.capacity) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>

                    <p className="text-xs text-gray-400 mt-2">
                      {remaining > 0
                        ? `${remaining} seats remaining`
                        : "No seats remaining"}
                    </p>

                  </div>

                  <button
                    disabled={isFull}
                    onClick={() =>
                      navigate(`/farmer/book/${slot._id}`)
                    }
                    className={`w-full py-3 rounded-xl font-semibold ${
                      isFull
                        ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                        : "bg-green-600 hover:bg-green-500 text-white"
                    }`}
                  >
                    {isFull ? "Slot Full" : "Book This Slot"}
                  </button>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
};

export default FarmerSlots;