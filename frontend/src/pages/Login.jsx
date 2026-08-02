import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { login as loginApi } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await loginApi(formData);
      login(response);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4"
      style={{ backgroundColor: "#E1D4C2" }}
    >
      <div className="tf-card w-full max-w-md p-8">
        <div className="mb-6 text-center">
          <div
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold"
            style={{ backgroundColor: "#6E473B", color: "#FAF7F2" }}
          >
            TF
          </div>
          <h1 className="text-2xl font-semibold" style={{ color: "#291C0E" }}>
            Welcome back
          </h1>
          <p className="mt-2 text-sm" style={{ color: "#6E473B" }}>
            Sign in to your TaskFlow workspace
          </p>
        </div>

        {error ? (
          <div className="mb-4 rounded-xl p-3 text-sm" style={{ backgroundColor: "#E1D4C2", color: "#6E473B" }}>
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            className="tf-input"
            placeholder="Email"
            value={formData.email}
            onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="tf-input"
              style={{ paddingRight: "3rem" }}
              placeholder="Password"
              value={formData.password}
              onChange={(event) => setFormData((prev) => ({ ...prev, password: event.target.value }))}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              style={{ color: "#6E473B" }}
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <button type="submit" disabled={loading} className="tf-btn-primary w-full">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: "#6E473B" }}>
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-medium" style={{ color: "#291C0E" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
