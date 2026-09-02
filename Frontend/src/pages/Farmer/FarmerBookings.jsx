import React, { useState } from "react";
import { useNavigate, useParams } from "react-router";

const FarmerBookSlot = () => {
  const { slotId } = useParams();
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    crop: "Wheat",
    expectedQty: "",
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

    if (!formData.crop || !formData.expectedQty) {
      setError("Please fill all details.");
      return;
    }

    if (Number(formData.expectedQty) <= 0) {
      setError("Expected quantity must be greater than 0.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/farmer/book-slot/${slotId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            crop: formData.crop,
            expectedQty: Number(formData.expectedQty),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Booking failed.");
        return;
      }

      if (data.success) {
        alert(
          `Slot booked successfully!\nYour token is ${data.booking.token}`
        );

        navigate("/farmer/bookings");
      }

    } catch (error) {
      console.error("BOOK SLOT ERROR =>", error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#061b14] text-white flex items-center justify-center p-6">

      <div className="w-full max-w-lg">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-green-300 hover:text-white"
        >
          ← Back
        </button>

        <div className="bg-[#0d2b21] border border-green-900 rounded-2xl p-7">

          <h1 className="text-3xl font-bold mb-2">
            Book Procurement Slot
          </h1>

          <p className="text-gray-400 mb-7">
            Enter your crop and expected quantity.
          </p>

          {error && (
            <div className="bg-red-900/40 border border-red-500 text-red-200 rounded-xl p-3 mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Crop
              </label>

              <select
                name="crop"
                value={formData.crop}
                onChange={handleChange}
                className="w-full bg-[#061b14] border border-green-800 rounded-xl px-4 py-3 outline-none"
              >
                <option value="Wheat">Wheat</option>
                <option value="Rice">Rice</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Expected Quantity (Quintal)
              </label>

              <input
                type="number"
                name="expectedQty"
                value={formData.expectedQty}
                onChange={handleChange}
                min="1"
                placeholder="Enter quantity"
                className="w-full bg-[#061b14] border border-green-800 rounded-xl px-4 py-3 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-500 disabled:bg-gray-600 py-3 rounded-xl font-semibold"
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>

          </form>

        </div>

      </div>
    </div>
  );
};

export default FarmerBookSlot;