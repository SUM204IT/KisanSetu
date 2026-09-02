import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Plus,
  RefreshCw,
  ShieldCheck,
  MapPin,
  Building2,
  Wheat,
  Users,
  Clock,
  Pencil,
} from "lucide-react";

import { getCentres, updateCentre, toggleCentreStatus  } from "../../services/admin.auth.api";

const AdminCentres = () => {
  const navigate = useNavigate();

  const [centres, setCentres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingCentre, setEditingCentre] = useState(null);
  const [saving, setSaving] = useState(false);   

  const fetchCentres = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getCentres();

      if (!data?.success) {
        setError(
          data?.message || "Unable to fetch procurement centres."
        );
        return;
      }

      setCentres(data.centres || []);
    } catch (error) {
      console.error("FETCH CENTRES ERROR =>", error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCentre = async (e) => {
  e.preventDefault();

  if (!editingCentre) return;

  try {
    setSaving(true);

    const data = await updateCentre(
      editingCentre._id,
      {
        name: editingCentre.name,
        address: editingCentre.address,
        village: editingCentre.village,
        district: editingCentre.district,
        state: editingCentre.state,
        supportedCrops: editingCentre.supportedCrops,
        dailyCapacity: Number(editingCentre.dailyCapacity),
        totalCounters: Number(editingCentre.totalCounters),
        openingTime: editingCentre.openingTime,
        closingTime: editingCentre.closingTime,
      }
    );

    if (!data?.success) {
      alert(data?.message || "Unable to update centre.");
      return;
    }

    alert(data.message);

    setEditingCentre(null);
    fetchCentres();
  } catch (error) {
    console.error("UPDATE CENTRE ERROR =>", error);
    alert("Unable to update procurement centre.");
  } finally {
    setSaving(false);
  }
};

const handleToggleCentreStatus = async (centreId) => {
  try {
    const data = await toggleCentreStatus(centreId);

    if (!data?.success) {
      alert(data?.message || "Unable to update centre status.");
      return;
    }

    alert(data.message);

    fetchCentres();
  } catch (error) {
    console.error("TOGGLE CENTRE STATUS ERROR =>", error);
    alert("Unable to update centre status.");
  }
};

  useEffect(() => {
    fetchCentres();
  }, []);

  return (
    <div className="min-h-screen bg-[#111827] text-white">

      {/* HEADER */}
      <header className="bg-[#1F2937] border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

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
                Manage Procurement Centres
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/admin")}
            className="flex items-center gap-2 text-gray-400 hover:text-[#E3A857] transition"
          >
            <ArrowLeft size={18} />
            Dashboard
          </button>

        </div>
      </header>

      {editingCentre && (
  <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
    <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

      {/* MODAL HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold">
            Edit Procurement Centre
          </h3>

          <p className="text-gray-400 text-sm mt-1">
            Centre ID: {editingCentre.centreId}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEditingCentre(null)}
          className="w-9 h-9 rounded-lg bg-[#111827] text-gray-400 hover:text-white transition"
        >
          ✕
        </button>
      </div>

      {/* FORM */}
      <form onSubmit={handleUpdateCentre} className="space-y-5">

        {/* CENTRE NAME */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Centre Name
          </label>

          <input
            type="text"
            value={editingCentre.name || ""}
            onChange={(e) =>
              setEditingCentre({
                ...editingCentre,
                name: e.target.value,
              })
            }
            className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
            required
          />
        </div>

        {/* ADDRESS */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Address
          </label>

          <input
            type="text"
            value={editingCentre.address || ""}
            onChange={(e) =>
              setEditingCentre({
                ...editingCentre,
                address: e.target.value,
              })
            }
            className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
            required
          />
        </div>

        {/* LOCATION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Village
            </label>

            <input
              type="text"
              value={editingCentre.village || ""}
              onChange={(e) =>
                setEditingCentre({
                  ...editingCentre,
                  village: e.target.value,
                })
              }
              className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              District
            </label>

            <input
              type="text"
              value={editingCentre.district || ""}
              onChange={(e) =>
                setEditingCentre({
                  ...editingCentre,
                  district: e.target.value,
                })
              }
              className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              State
            </label>

            <input
              type="text"
              value={editingCentre.state || ""}
              onChange={(e) =>
                setEditingCentre({
                  ...editingCentre,
                  state: e.target.value,
                })
              }
              className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              required
            />
          </div>

        </div>

        {/* CAPACITY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Daily Capacity
            </label>

            <input
              type="number"
              min="1"
              value={editingCentre.dailyCapacity || ""}
              onChange={(e) =>
                setEditingCentre({
                  ...editingCentre,
                  dailyCapacity: e.target.value,
                })
              }
              className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Total Counters
            </label>

            <input
              type="number"
              min="1"
              value={editingCentre.totalCounters || ""}
              onChange={(e) =>
                setEditingCentre({
                  ...editingCentre,
                  totalCounters: e.target.value,
                })
              }
              className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              required
            />
          </div>

        </div>

        {/* SUPPORTED CROPS */}
        <div>
          <label className="block text-sm text-gray-400 mb-3">
            Supported Crops
          </label>

          <div className="grid grid-cols-3 gap-3">

            {["Wheat", "Rice", "Other"].map((crop) => (
              <label
                key={crop}
                className="flex items-center gap-3 bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={Boolean(
                    editingCentre.supportedCrops?.includes(crop)
                  )}
                  onChange={(e) => {
                    const currentCrops =
                      editingCentre.supportedCrops || [];

                    const updatedCrops = e.target.checked
                      ? [...currentCrops, crop]
                      : currentCrops.filter(
                          (item) => item !== crop
                        );

                    setEditingCentre({
                      ...editingCentre,
                      supportedCrops: updatedCrops,
                    });
                  }}
                  className="accent-[#E3A857]"
                />

                <span className="text-gray-300">
                  {crop}
                </span>
              </label>
            ))}

          </div>
        </div>

        {/* TIMING */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Opening Time
            </label>

            <input
              type="time"
              value={editingCentre.openingTime || ""}
              onChange={(e) =>
                setEditingCentre({
                  ...editingCentre,
                  openingTime: e.target.value,
                })
              }
              className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Closing Time
            </label>

            <input
              type="time"
              value={editingCentre.closingTime || ""}
              onChange={(e) =>
                setEditingCentre({
                  ...editingCentre,
                  closingTime: e.target.value,
                })
              }
              className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              required
            />
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 pt-3">

          <button
            type="button"
            onClick={() => setEditingCentre(null)}
            className="flex-1 py-3 rounded-xl bg-[#111827] border border-gray-700 text-gray-300 hover:text-white transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="flex-1 py-3 rounded-xl bg-[#E3A857] text-[#111827] font-semibold hover:opacity-90 disabled:opacity-50 transition"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

        </div>

      </form>
    </div>
  </div>
)}

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* TITLE */}
        <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">

          <div>
            <p className="text-gray-500">
              Administration
            </p>

            <h2 className="text-3xl font-bold mt-1">
              Procurement Centres
            </h2>

            <p className="text-gray-400 mt-2">
              Manage registered procurement locations.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/centres/create")}
            className="flex items-center justify-center gap-2 bg-[#E3A857] text-[#111827] px-5 py-3 rounded-xl font-semibold hover:bg-[#efb866] transition"
          >
            <Plus size={18} />
            Create Centre
          </button>

        </section>

        {/* ERROR */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 flex items-center justify-between gap-4">

            <p>{error}</p>

            <button
              onClick={fetchCentres}
              className="flex items-center gap-2 hover:text-white"
            >
              <RefreshCw size={16} />
              Retry
            </button>

          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl py-20 text-center">

            <div className="w-10 h-10 border-4 border-gray-700 border-t-[#E3A857] rounded-full animate-spin mx-auto mb-4" />

            <p className="text-gray-400">
              Loading procurement centres...
            </p>

          </div>
        ) : centres.length === 0 ? (

          /* EMPTY */
          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl py-20 text-center">

            <MapPin
              size={48}
              className="mx-auto mb-4 text-gray-600"
            />

            <h3 className="text-xl font-semibold">
              No procurement centres yet
            </h3>

            <p className="text-gray-400 mt-2">
              Create your first procurement centre.
            </p>

            <button
              onClick={() => navigate("/admin/centres/create")}
              className="mt-6 inline-flex items-center gap-2 bg-[#E3A857] text-[#111827] px-5 py-3 rounded-xl font-semibold"
            >
              <Plus size={18} />
              Create Centre
            </button>

          </div>

        ) : (

          /* CENTRE LIST */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {centres.map((centre) => (

              <div
                key={centre._id}
                className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6"
              >

                {/* TOP */}
<div className="flex items-start justify-between gap-4">

  {/* LEFT */}
  <div className="flex items-center gap-4">

    <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
      <MapPin
        size={23}
        className="text-[#E3A857]"
      />
    </div>

    <div>
      <h3 className="font-semibold text-lg">
        {centre.name ||
          centre.centreId ||
          "Procurement Centre"}
      </h3>

      <p className="text-sm text-gray-500">
        ID: {centre.centreId || "-"}
      </p>
    </div>

  </div>

  {/* RIGHT ACTIONS */}
  <div className="flex items-center gap-2">

    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        centre.isActive === false
          ? "bg-red-500/10 text-red-300"
          : "bg-green-500/10 text-green-300"
      }`}
    >
      {centre.isActive === false ? "Inactive" : "Active"}
    </span>

    <button
      onClick={() => setEditingCentre({ ...centre })}
      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-gray-700 text-gray-300 hover:text-[#E3A857] hover:border-[#E3A857] transition"
    >
      <Pencil size={16} />
      Edit
    </button>

    <button
      onClick={() => handleToggleCentreStatus(centre._id)}
      className={`px-4 py-2 rounded-xl font-semibold transition ${
        centre.isActive === false
          ? "bg-green-600 hover:bg-green-700 text-white"
          : "bg-red-600 hover:bg-red-700 text-white"
      }`}
    >
      {centre.isActive === false
        ? "Activate"
        : "Deactivate"}
    </button>

  </div>

</div>

                {/* LOCATION */}
                <div className="mt-6 space-y-3">

                  <div className="flex items-start gap-3 text-sm">
                    <Building2
                      size={17}
                      className="text-gray-500 mt-0.5"
                    />

                    <div>
                      <p className="text-gray-300">
                        {centre.address || "-"}
                      </p>

                      <p className="text-gray-500 mt-1">
                        {centre.village || "-"},{" "}
                        {centre.district || "-"},{" "}
                        {centre.state || "-"}
                      </p>
                    </div>
                  </div>

                </div>

                {/* DETAILS */}
                <div className="mt-6 grid grid-cols-2 gap-3">

                  <div className="bg-[#111827] rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <Users size={15} />
                      Daily Capacity
                    </div>

                    <p className="text-lg font-semibold mt-2">
                      {centre.dailyCapacity ?? "-"}
                    </p>
                  </div>

                  <div className="bg-[#111827] rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <Users size={15} />
                      Counters
                    </div>

                    <p className="text-lg font-semibold mt-2">
                      {centre.totalCounters ?? "-"}
                    </p>
                  </div>

                </div>

                {/* CROPS */}
                <div className="mt-5">

                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <Wheat
                      size={16}
                      className="text-[#E3A857]"
                    />
                    Supported Crops
                  </div>

                  <div className="flex flex-wrap gap-2">

                    {Array.isArray(centre.supportedCrops) &&
                    centre.supportedCrops.length > 0 ? (

                      centre.supportedCrops.map((crop) => (
                        <span
                          key={crop}
                          className="px-3 py-1 rounded-full bg-[#111827] border border-gray-700 text-xs text-gray-300"
                        >
                          {crop}
                        </span>
                      ))

                    ) : (
                      <span className="text-xs text-gray-500">
                        No crops specified
                      </span>
                    )}

                  </div>

                </div>

                {/* TIMING */}
                <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">

                  <Clock
                    size={16}
                    className="text-[#E3A857]"
                  />

                  <span>
                    {centre.openingTime || "--:--"}
                    {" - "}
                    {centre.closingTime || "--:--"}
                  </span>

                </div>

              </div>

            ))}

          </div>
        )}

      </main>
    </div>
  );
};

export default AdminCentres;