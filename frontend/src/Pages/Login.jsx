import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

function Login() {
  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "RESIDENT"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await login(form.username, form.password);

      if (user.role !== form.role) {
        logout();
        throw new Error("ROLE_MISMATCH");
      }

      navigate("/hostels");
    } catch (err) {
      setError(
        err.message === "ROLE_MISMATCH"
          ? "Selected role does not match your account"
          : err.response?.status === 401
          ? "Invalid username or password"
          : "Login failed. Check your credentials and backend."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card auth">
      <h2>Hostel Room Management Login</h2>

      {location.state?.message && (
        <p className="success">{location.state.message}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="RESIDENT">Resident</option>
          <option value="WARDEN">Warden</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p>
        No account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;