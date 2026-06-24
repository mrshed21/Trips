import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock, FaHome } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import "./LoginRegistter.css";

/**
 * Login
 *
 * Production-ready login page.
 *
 * - Uses the shared axios instance (`src/services/api.js`).
 * - Calls `POST /auth/login` with `{ email, password }`.
 * - Hands the returned `{ token, user }` to AuthContext.login() so the session
 *   is stored globally (token + user persisted by the context, never touched here).
 * - Redirects admins to `/Dashboard`, regular users to `/`.
 * - Shows backend error messages under the form and disables the button while loading.
 */
const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear any previous error as soon as the user edits a field.
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    setLoading(true);
    try {
      // The axios response interceptor already unwraps `response.data`, so `res`
      // here is the backend body: { success, message, data }.
      const res = await api.post("/auth/login", {
        email: form.email.trim(),
        password: form.password.trim(),
      });

      const { token, user } = res.data;

      // Store the session globally via AuthContext (handles persistence).
      login(token, user);

      // Role-based redirect.
      if (user?.role === "admin") {
        navigate("/Dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      // Prefer the backend's error message, fall back to a generic one.
      const message =
        err?.response?.data?.message || "Login failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="body-login wrapper">
      <div className="form-box">
        <form className="formLogin" onSubmit={handleSubmit}>
          <Link to="/">
            <FaHome className="ReturnToHome" />
          </Link>

          <h1 className="text-black">تسجيل دخول</h1>

          <div className="input-box">
            <input
              type="email"
              placeholder="Email"
              required
              name="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              disabled={loading}
            />
            <FaUser className="icon" />
          </div>

          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              required
              name="password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              disabled={loading}
            />
            <FaLock className="icon" />
          </div>

          {/* Error message */}
          {error && (
            <p
              role="alert"
              style={{
                color: "#dc2626",
                background: "#fee2e2",
                border: "1px solid #fecaca",
                padding: "8px 12px",
                borderRadius: "8px",
                fontSize: "0.9rem",
                textAlign: "center",
                width: "100%",
                marginBottom: "10px",
              }}
            >
              {error}
            </p>
          )}

          <div className="remeber-forgot">
            <label>
              <input type="checkbox" disabled={loading} /> ذكرني
            </label>
            <a href="#">نسيت كلمة السر</a>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "جاري تسجيل الدخول..." : "تسجيل دخول"}
          </button>

          <div className="register-link">
            <p>
              ليس لديك حساب؟ <Link to="/register">تسجيل</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;