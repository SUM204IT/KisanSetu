import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useOperatorAuthContext } from "../../context/operator.auth.context";

const OperatorLogin = () => {
  const navigate = useNavigate();
  const { login } = useOperatorAuthContext();

  const [operatorId, setOperatorId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!operatorId || !password) {
      setError("Please enter Operator ID and password.");
      return;
    }

    try {
      setLoading(true);

      const data = await login({
        operatorId,
        password,
      });

      if (data?.success) {
        navigate("/operator", { replace: true });
      } else {
        setError(data?.message || "Invalid Operator ID or password.");
      }
    } catch (err) {
      console.error("OPERATOR LOGIN ERROR =>", err);
      setError("Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Operator Login
            </h1>

            <p className="text-slate-500 mt-2">
              Login to manage your procurement centre
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Operator ID
              </label>

              <input
                type="text"
                value={operatorId}
                onChange={(e) => setOperatorId(e.target.value)}
                placeholder="Enter Operator ID"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-slate-900 text-white py-3 font-semibold hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full mt-4 text-sm text-slate-500 hover:text-slate-900"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default OperatorLogin;
