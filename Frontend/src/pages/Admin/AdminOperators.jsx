import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Plus,
  RefreshCw,
  ShieldCheck,
  UserRound,
  MapPin,
  Phone,
} from "lucide-react";

import { getOperators, toggleOperatorStatus } from "../../services/admin.auth.api";

const AdminOperators = () => {
  const navigate = useNavigate();

  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOperators = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getOperators();

      if (!data?.success) {
        setError(data?.message || "Unable to fetch operators.");
        return;
      }

      setOperators(data.operators || []);
    } catch (error) {
      console.error("FETCH OPERATORS ERROR =>", error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (operatorId) => {
  const data = await toggleOperatorStatus(operatorId);

  if (data.success) {
    alert(data.message);
    fetchOperators();
  } else {
    alert(data.message);
  }
};

  useEffect(() => {
    fetchOperators();
  }, []);

  return (
    <div className="min-h-screen bg-[#111827] text-white">

      {/* NAVBAR */}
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
                Manage Operators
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

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* HEADER */}
        <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">

          <div>
            <p className="text-gray-500">
              Administration
            </p>

            <h2 className="text-3xl font-bold mt-1">
              Operators
            </h2>

            <p className="text-gray-400 mt-2">
              Manage registered procurement centre operators.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/operators/create")}
            className="flex items-center justify-center gap-2 bg-[#E3A857] text-[#111827] px-5 py-3 rounded-xl font-semibold hover:bg-[#efb866] transition"
          >
            <Plus size={18} />
            Create Operator
          </button>

        </section>

        {/* ERROR */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 flex items-center justify-between gap-4">

            <p>{error}</p>

            <button
              onClick={fetchOperators}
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
              Loading operators...
            </p>

          </div>

        ) : operators.length === 0 ? (

          /* EMPTY */
          <div className="bg-[#1F2937] border border-gray-700 rounded-2xl py-20 text-center">

            <UserRound
              size={48}
              className="mx-auto mb-4 text-gray-600"
            />

            <h3 className="text-xl font-semibold">
              No operators yet
            </h3>

            <p className="text-gray-400 mt-2">
              Create your first procurement operator.
            </p>

            <button
              onClick={() => navigate("/admin/operators/create")}
              className="mt-6 inline-flex items-center gap-2 bg-[#E3A857] text-[#111827] px-5 py-3 rounded-xl font-semibold"
            >
              <Plus size={18} />
              Create Operator
            </button>

          </div>

        ) : (

          /* OPERATOR LIST */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {operators.map((operator) => (

              <div
                key={operator._id}
                className="bg-[#1F2937] border border-gray-700 rounded-2xl p-6"
              >

                {/* TOP */}
                <div className="flex items-start justify-between">

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-[#111827] flex items-center justify-center">
                      <UserRound
                        size={23}
                        className="text-[#E3A857]"
                      />
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg">
                        {operator.name ||
                          operator.operatorId ||
                          "Operator"}
                      </h3>

                      <p className="text-sm text-gray-500">
                        ID: {operator.operatorId || "-"}
                      </p>
                    </div>

                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      operator.isActive === false
                        ? "bg-red-500/10 text-red-300"
                        : "bg-green-500/10 text-green-300"
                    }`}
                  >
                    {operator.isActive === false
                      ? "Inactive"
                      : "Active"}
                  </span>

                </div>

                {/* DETAILS */}
                <div className="mt-6 space-y-3">

                  <div className="flex items-center gap-3 text-sm">
                    <Phone
                      size={17}
                      className="text-gray-500"
                    />

                    <span className="text-gray-300">
                      {operator.mobile || "-"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <MapPin
                      size={17}
                      className="text-gray-500"
                    />

                    <span className="text-gray-300">
                      {operator.assignedCentre?.name ||
                        "No centre assigned"}
                    </span>
                  </div>

                </div>

                {/* STATUS ACTION */}
  <div className="mt-6 pt-5 border-t border-gray-700">
    <button
      onClick={() => handleToggleStatus(operator._id)}
      className={`w-full py-2.5 rounded-xl font-semibold transition ${
        operator.isActive === false
          ? "bg-green-600 hover:bg-green-700 text-white"
          : "bg-red-600 hover:bg-red-700 text-white"
      }`}
    >
      {operator.isActive === false
        ? "Activate Operator"
        : "Deactivate Operator"}
    </button>
  </div>

              </div>

            ))}

          </div>

        )}

      </main>
    </div>
  );
};

export default AdminOperators;