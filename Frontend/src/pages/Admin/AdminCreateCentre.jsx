import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Building2,
  Map,
  Wheat,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { createCentre } from "../../services/admin.auth.api";

const AdminCreateCentre = () => {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [formData, setFormData] = useState({
    centreId: "",
    name: "",
    address: "",
    village: "",
    district: "",
    state: "",
    supportedCrops: [],
    dailyCapacity: "",
    totalCounters: "",
    openingTime: "",
    closingTime: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage({
      type: "",
      text: "",
    });
  };

  const handleCropChange = (crop) => {
    setFormData((prev) => {
      const alreadySelected = prev.supportedCrops.includes(crop);

      return {
        ...prev,
        supportedCrops: alreadySelected
          ? prev.supportedCrops.filter((item) => item !== crop)
          : [...prev.supportedCrops, crop],
      };
    });

    setMessage({
      type: "",
      text: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage({
      type: "",
      text: "",
    });

    const {
      centreId,
      name,
      address,
      village,
      district,
      state,
      supportedCrops,
      dailyCapacity,
      totalCounters,
      openingTime,
      closingTime,
    } = formData;

    if (
      !centreId ||
      !name ||
      !address ||
      !village ||
      !district ||
      !state ||
      !dailyCapacity ||
      !totalCounters ||
      !openingTime ||
      !closingTime
    ) {
      setMessage({
        type: "error",
        text: "Please fill all fields.",
      });
      return;
    }

    if (supportedCrops.length === 0) {
      setMessage({
        type: "error",
        text: "Please select at least one supported crop.",
      });
      return;
    }

    if (Number(dailyCapacity) <= 0) {
      setMessage({
        type: "error",
        text: "Daily capacity must be greater than 0.",
      });
      return;
    }

    if (Number(totalCounters) <= 0) {
      setMessage({
        type: "error",
        text: "Total counters must be greater than 0.",
      });
      return;
    }

    try {
      setSubmitting(true);

      const data = await createCentre({
        centreId: centreId.trim(),
        name: name.trim(),
        address: address.trim(),
        village: village.trim(),
        district: district.trim(),
        state: state.trim(),
        supportedCrops,
        dailyCapacity: Number(dailyCapacity),
        totalCounters: Number(totalCounters),
        openingTime,
        closingTime,
      });

      if (!data?.success) {
        setMessage({
          type: "error",
          text: data?.message || "Unable to create procurement centre.",
        });
        return;
      }

      setMessage({
        type: "success",
        text: data?.message || "Procurement centre created successfully.",
      });

      setFormData({
        centreId: "",
        name: "",
        address: "",
        village: "",
        district: "",
        state: "",
        supportedCrops: [],
        dailyCapacity: "",
        totalCounters: "",
        openingTime: "",
        closingTime: "",
      });
    } catch (error) {
      console.error("CREATE CENTRE ERROR =>", error);

      setMessage({
        type: "error",
        text: "Unable to connect to server.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white">

      {/* HEADER */}
      <header className="bg-[#1F2937] border-b border-gray-700">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E3A857] flex items-center justify-center">
              <ShieldCheck
                size={22}
                className="text-[#111827]"
              />
            </div>

            <div>
              <h1 className="font-semibold text-lg" onClick={() => navigate("/")}>
                KisanSetu
              </h1>

              <p className="text-xs text-gray-400">
                Create Procurement Centre
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/admin/centres")}
            className="flex items-center gap-2 text-gray-400 hover:text-[#E3A857] transition"
          >
            <ArrowLeft size={18} />
            Centres
          </button>

        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-3xl mx-auto px-6 py-10">

        <section className="mb-8">
          <p className="text-gray-500">
            Administration
          </p>

          <h2 className="text-3xl font-bold mt-1">
            Create Procurement Centre
          </h2>

          <p className="text-gray-400 mt-2">
            Add and configure a new procurement centre.
          </p>
        </section>

        <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6 md:p-8">

          {/* MESSAGE */}
          {message.text && (
            <div
              className={`mb-6 p-4 rounded-xl border flex items-start gap-3 ${
                message.type === "success"
                  ? "bg-green-500/10 border-green-500/30 text-green-300"
                  : "bg-red-500/10 border-red-500/30 text-red-300"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle
                  size={20}
                  className="mt-0.5 shrink-0"
                />
              ) : (
                <AlertCircle
                  size={20}
                  className="mt-0.5 shrink-0"
                />
              )}

              <p className="text-sm">
                {message.text}
              </p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* CENTRE ID */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Centre ID
              </label>

              <div className="relative">
                <Building2
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  name="centreId"
                  value={formData.centreId}
                  onChange={handleChange}
                  placeholder="e.g. PC001"
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                />
              </div>
            </div>

            {/* NAME */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Centre Name
              </label>

              <div className="relative">
                <Building2
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter procurement centre name"
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                />
              </div>
            </div>

            {/* ADDRESS */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Address
              </label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-4 top-4 text-gray-500"
                />

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  rows={3}
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition resize-none"
                />
              </div>
            </div>

            {/* VILLAGE */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Village
              </label>

              <div className="relative">
                <Map
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  name="village"
                  value={formData.village}
                  onChange={handleChange}
                  placeholder="Enter village"
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                />
              </div>
            </div>

            {/* DISTRICT */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                District
              </label>

              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                placeholder="Enter district"
                className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 px-4 outline-none focus:border-[#E3A857] transition"
              />
            </div>

            {/* STATE */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                State
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
                className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 px-4 outline-none focus:border-[#E3A857] transition"
              />
            </div>

            {/* CROPS */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Supported Crops
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                {["Wheat", "Rice", "Other"].map((crop) => (
                  <label
                    key={crop}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                      formData.supportedCrops.includes(crop)
                        ? "border-[#E3A857] bg-[#E3A857]/10"
                        : "border-gray-700 bg-[#111827]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.supportedCrops.includes(crop)}
                      onChange={() => handleCropChange(crop)}
                      className="accent-[#E3A857]"
                    />

                    <Wheat
                      size={17}
                      className="text-[#E3A857]"
                    />

                    <span>{crop}</span>
                  </label>
                ))}

              </div>
            </div>

            {/* CAPACITY + COUNTERS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Daily Capacity
                </label>

                <div className="relative">
                  <Users
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="number"
                    name="dailyCapacity"
                    value={formData.dailyCapacity}
                    onChange={handleChange}
                    min="1"
                    placeholder="e.g. 500"
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Total Counters
                </label>

                <div className="relative">
                  <Users
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="number"
                    name="totalCounters"
                    value={formData.totalCounters}
                    onChange={handleChange}
                    min="1"
                    placeholder="e.g. 4"
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                  />
                </div>
              </div>

            </div>

            {/* TIME */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Opening Time
                </label>

                <div className="relative">
                  <Clock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="time"
                    name="openingTime"
                    value={formData.openingTime}
                    onChange={handleChange}
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Closing Time
                </label>

                <div className="relative">
                  <Clock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="time"
                    name="closingTime"
                    value={formData.closingTime}
                    onChange={handleChange}
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                  />
                </div>
              </div>

            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#E3A857] text-[#111827] py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#efb866] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#111827]/30 border-t-[#111827] rounded-full animate-spin" />
                  Creating Centre...
                </>
              ) : (
                <>
                  <MapPin size={19} />
                  Create Procurement Centre
                </>
              )}
            </button>

          </form>
        </div>
      </main>
    </div>
  );
};

export default AdminCreateCentre;