import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { register as registerApi } from "../services/authService";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await registerApi(formData);
      setSuccess("Account created successfully. You can now sign in.");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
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
            Create account
          </h1>
          <p className="mt-2 text-sm" style={{ color: "#6E473B" }}>
            Join TaskFlow to manage your team work
          </p>
        </div>

        {error ? (
          <div className="mb-4 rounded-xl p-3 text-sm" style={{ backgroundColor: "#E1D4C2", color: "#6E473B" }}>
            {error}
          </div>
        ) : null}
        {success ? (
          <div className="mb-4 rounded-xl p-3 text-sm" style={{ backgroundColor: "#E1D4C2", color: "#291C0E" }}>
            {success}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="tf-input"
            placeholder="Full name"
            value={formData.name}
            onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
            required
          />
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
          <select
            className="tf-input"
            value={formData.role}
            onChange={(event) => setFormData((prev) => ({ ...prev, role: event.target.value }))}
          >
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button type="submit" disabled={loading} className="tf-btn-primary w-full">
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: "#6E473B" }}>
          Already have an account?{" "}
          <Link to="/login" className="font-medium" style={{ color: "#291C0E" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
