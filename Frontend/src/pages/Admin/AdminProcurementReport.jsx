import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  RefreshCw,
  ShieldCheck,
  Wheat,
  CheckCircle,
  Clock,
  XCircle,
  ClipboardList,
} from "lucide-react";

import { getProcurementReport } from "../../services/admin.auth.api";

const AdminProcurementReport = () => {
  const navigate = useNavigate();

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReport = async (selectedDate = date) => {
    try {
      setLoading(true);
      setError("");

      const data = await getProcurementReport(selectedDate);

      if (!data?.success) {
        setError(
          data?.message ||
            "Unable to fetch procurement report."
        );
        return;
      }

      setReport(data.report);
    } catch (error) {
      console.error(
        "FETCH PROCUREMENT REPORT ERROR =>",
        error
      );

      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;

    setDate(selectedDate);
    fetchReport(selectedDate);
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white">

      {/* =========================
          NAVBAR
      ========================= */}

      <header className="bg-[#1F2937] border-b border-gray-700">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate("/admin")}
              className="text-gray-400 hover:text-[#E3A857] transition"
            >
              <ArrowLeft size={22} />
            </button>

            <div className="w-10 h-10 rounded-lg bg-[#E3A857] flex items-center justify-center">

              <ShieldCheck
                size={22}
                color="#111827"
              />

            </div>

            <div>

              <h1 className="font-semibold text-lg">
                KisanSetu
              </h1>

              <p className="text-xs text-gray-400">
                Procurement Report
              </p>

            </div>

          </div>

        </div>

      </header>

      {/* =========================
          MAIN
      ========================= */}

      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Header */}

        <section className="mb-8">

          <p className="text-gray-500">
            Administration
          </p>

          <h2 className="text-3xl font-bold mt-1">
            Procurement Report
          </h2>

          <p className="text-gray-400 mt-2">
            Monitor daily crop bookings and procurement.
          </p>

        </section>

        {/* =========================
            DATE FILTER
        ========================= */}

        <section className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6 mb-8">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">

            <div>

              <label className="block text-sm text-gray-400 mb-2">
                Select Date
              </label>

              <input
                type="date"
                value={date}
                onChange={handleDateChange}
                className="bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-[#E3A857]"
              />

            </div>

            <button
              onClick={() => fetchReport()}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#111827] border border-gray-700 text-gray-300 hover:text-[#E3A857] hover:border-[#E3A857] transition"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

          </div>

        </section>

        {/* Error */}

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300">
            {error}
          </div>
        )}

        {/* Loading */}

        {loading ? (

          <div className="flex items-center justify-center py-20">

            <div className="text-center">

              <div className="w-12 h-12 border-4 border-gray-700 border-t-[#E3A857] rounded-full animate-spin mx-auto mb-4" />

              <p className="text-[#E3A857]">
                Loading procurement report...
              </p>

            </div>

          </div>

        ) : report ? (

          <>

            {/* =========================
                SUMMARY
            ========================= */}

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

              {/* Expected */}

              <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

                <Wheat
                  size={25}
                  className="text-[#E3A857]"
                />

                <p className="text-gray-400 text-sm mt-4">
                  Expected Crop
                </p>

                <p className="text-3xl font-bold mt-2 text-[#E3A857]">
                  {report.totalExpectedQty || 0}
                  <span className="text-base font-normal ml-2">
                    KG
                  </span>
                </p>

              </div>

              {/* Procured */}

              <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

                <CheckCircle
                  size={25}
                  className="text-green-400"
                />

                <p className="text-gray-400 text-sm mt-4">
                  Procured Crop
                </p>

                <p className="text-3xl font-bold mt-2 text-green-400">
                  {report.totalProcuredQty || 0}
                  <span className="text-base font-normal ml-2">
                    KG
                  </span>
                </p>

              </div>

              {/* Bookings */}

              <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

                <ClipboardList
                  size={25}
                  className="text-[#E3A857]"
                />

                <p className="text-gray-400 text-sm mt-4">
                  Total Bookings
                </p>

                <p className="text-3xl font-bold mt-2 text-[#E3A857]">
                  {report.totalBookings || 0}
                </p>

              </div>

              {/* Completed */}

              <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

                <CheckCircle
                  size={25}
                  className="text-green-400"
                />

                <p className="text-gray-400 text-sm mt-4">
                  Completed
                </p>

                <p className="text-3xl font-bold mt-2 text-green-400">
                  {report.completedBookings || 0}
                </p>

              </div>

            </section>

            {/* =========================
                STATUS SUMMARY
            ========================= */}

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">

              <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

                <div className="flex items-center gap-3">

                  <Clock
                    size={22}
                    className="text-yellow-400"
                  />

                  <div>

                    <p className="text-gray-400 text-sm">
                      Pending
                    </p>

                    <p className="text-2xl font-bold mt-1 text-yellow-400">
                      {report.pendingBookings || 0}
                    </p>

                  </div>

                </div>

              </div>

              <div className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

                <div className="flex items-center gap-3">

                  <XCircle
                    size={22}
                    className="text-red-400"
                  />

                  <div>

                    <p className="text-gray-400 text-sm">
                      Cancelled
                    </p>

                    <p className="text-2xl font-bold mt-1 text-red-400">
                      {report.cancelledBookings || 0}
                    </p>

                  </div>

                </div>

              </div>

            </section>

            {/* =========================
                CROP WISE
            ========================= */}

            <section className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6">

              <div className="mb-5">

                <h3 className="text-xl font-semibold">
                  Crop-wise Procurement
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Expected and actual quantity by crop
                </p>

              </div>

              {report.cropWise?.length === 0 ? (

                <div className="text-center py-12">

                  <Wheat
                    size={40}
                    className="mx-auto mb-3 text-gray-600"
                  />

                  <p className="text-gray-400">
                    No crop bookings found for this date.
                  </p>

                </div>

              ) : (

                <div className="overflow-x-auto">

                  <table className="w-full text-left">

                    <thead>

                      <tr className="border-b border-gray-700">

                        <th className="py-4 text-sm text-gray-400 font-medium">
                          Crop
                        </th>

                        <th className="py-4 text-sm text-gray-400 font-medium">
                          Bookings
                        </th>

                        <th className="py-4 text-sm text-gray-400 font-medium">
                          Expected (KG)
                        </th>

                        <th className="py-4 text-sm text-gray-400 font-medium">
                          Procured (KG)
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {report.cropWise.map((item) => (

                        <tr
                          key={item.crop}
                          className="border-b border-gray-700/50"
                        >

                          <td className="py-4 font-semibold">
                            {item.crop}
                          </td>

                          <td className="py-4 text-gray-300">
                            {item.bookings}
                          </td>

                          <td className="py-4 text-[#E3A857] font-semibold">
                            {item.expectedQty} KG
                          </td>

                          <td className="py-4 text-green-400 font-semibold">
                            {item.procuredQty} KG
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              )}

            </section>

          </>

        ) : null}

      </main>

    </div>
  );
};

export default AdminProcurementReport;