import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  ShieldCheck,
  UserPlus,
  UserRound,
  Phone,
  Lock,
  MapPin,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import {
  createOperator,
  getCentres,
} from "../../services/admin.auth.api";

const AdminCreateOperator = () => {
  const navigate = useNavigate();

  const [centres, setCentres] = useState([]);
  const [loadingCentres, setLoadingCentres] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [formData, setFormData] = useState({
    operatorId: "",
    name: "",
    mobile: "",
    password: "",
    assignedCentre: "",
  });

  // =========================
  // FETCH CENTRES
  // =========================

  const fetchCentres = async () => {
    try {
      setLoadingCentres(true);

      const data = await getCentres();

      if (!data?.success) {
        setMessage({
          type: "error",
          text:
            data?.message ||
            "Unable to fetch procurement centres.",
        });
        return;
      }

      setCentres(data.centres || []);
    } catch (error) {
      console.error("FETCH CENTRES ERROR =>", error);

      setMessage({
        type: "error",
        text: "Unable to connect to server.",
      });
    } finally {
      setLoadingCentres(false);
    }
  };

  useEffect(() => {
    fetchCentres();
  }, []);

  // =========================
  // INPUT CHANGE
  // =========================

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

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage({
      type: "",
      text: "",
    });

    const {
      operatorId,
      name,
      mobile,
      password,
      assignedCentre,
    } = formData;

    if (
      !operatorId ||
      !name ||
      !mobile ||
      !password ||
      !assignedCentre
    ) {
      setMessage({
        type: "error",
        text: "Please fill all fields.",
      });

      return;
    }

    if (mobile.length !== 10) {
      setMessage({
        type: "error",
        text: "Mobile number must be 10 digits.",
      });

      return;
    }

    if (password.length < 6) {
      setMessage({
        type: "error",
        text: "Password must be at least 6 characters.",
      });

      return;
    }

    try {
      setSubmitting(true);

      const data = await createOperator({
        operatorId: operatorId.trim(),
        name: name.trim(),
        mobile: mobile.trim(),
        password,
        assignedCentre,
      });

      if (!data?.success) {
        setMessage({
          type: "error",
          text:
            data?.message ||
            "Unable to create operator.",
        });

        return;
      }

      setMessage({
        type: "success",
        text:
          data?.message ||
          "Operator created successfully.",
      });

      setFormData({
        operatorId: "",
        name: "",
        mobile: "",
        password: "",
        assignedCentre: "",
      });

    } catch (error) {
      console.error("CREATE OPERATOR ERROR =>", error);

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

      {/* =========================
          NAVBAR
      ========================= */}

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
                Create Operator
              </p>
            </div>

          </div>

          <button
            onClick={() => navigate("/admin/operators")}
            className="flex items-center gap-2 text-gray-400 hover:text-[#E3A857] transition"
          >
            <ArrowLeft size={18} />
            Operators
          </button>

        </div>

      </header>

      {/* =========================
          MAIN
      ========================= */}

      <main className="max-w-3xl mx-auto px-6 py-10">

        {/* HEADER */}

        <section className="mb-8">

          <p className="text-gray-500">
            Administration
          </p>

          <h2 className="text-3xl font-bold mt-1">
            Create Operator
          </h2>

          <p className="text-gray-400 mt-2">
            Register an operator and assign them to a
            procurement centre.
          </p>

        </section>

        {/* FORM CARD */}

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

            {/* OPERATOR ID */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Operator ID
              </label>

              <div className="relative">

                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  name="operatorId"
                  value={formData.operatorId}
                  onChange={handleChange}
                  placeholder="e.g. OP001"
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                />

              </div>

            </div>

            {/* NAME */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Operator Name
              </label>

              <div className="relative">

                <UserPlus
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter operator name"
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                />

              </div>

            </div>

            {/* MOBILE */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Mobile Number
              </label>

              <div className="relative">

                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={(e) => {
                    const value = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);

                    setFormData((prev) => ({
                      ...prev,
                      mobile: value,
                    }));

                    setMessage({
                      type: "",
                      text: "",
                    });
                  }}
                  placeholder="10 digit mobile number"
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition"
                />

              </div>

            </div>

            {/* CENTRE */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Assign Procurement Centre
              </label>

              <div className="relative">

                <MapPin
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                />

                <select
                  name="assignedCentre"
                  value={formData.assignedCentre}
                  onChange={handleChange}
                  disabled={loadingCentres}
                  className="w-full appearance-none bg-[#111827] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-[#E3A857] transition text-white disabled:opacity-50"
                >

                  <option value="">
                    {loadingCentres
                      ? "Loading centres..."
                      : "Select procurement centre"}
                  </option>

                  {centres.map((centre) => (
                    <option
                      key={centre._id}
                      value={centre._id}
                    >
                      {centre.name} —{" "}
                      {centre.centreId}
                    </option>
                  ))}

                </select>

              </div>

              {!loadingCentres &&
                centres.length === 0 && (
                  <p className="text-xs text-yellow-400 mt-2">
                    No procurement centre available.
                    Create a centre first.
                  </p>
                )}

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={submitting || loadingCentres}
              className="w-full bg-[#E3A857] text-[#111827] py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#efb866] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >

              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#111827]/30 border-t-[#111827] rounded-full animate-spin" />
                  Creating Operator...
                </>
              ) : (
                <>
                  <UserPlus size={19} />
                  Create Operator
                </>
              )}

            </button>

          </form>

        </div>

      </main>

    </div>
  );
};

export default AdminCreateOperator;