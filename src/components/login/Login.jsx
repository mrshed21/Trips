import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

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
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-10">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">تسجيل الدخول</h1>

        {error && (
          <p role="alert" className="text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <FaUser className="absolute right-3 top-3.5 text-gray-400" />
            <input
              type="email" name="email" value={form.email}
              onChange={handleChange} placeholder="البريد الإلكتروني"
              autoComplete="email" required disabled={loading}
              className="w-full border rounded-xl pr-10 px-4 py-3 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute right-3 top-3.5 text-gray-400" />
            <input
              type="password" name="password" value={form.password}
              onChange={handleChange} placeholder="كلمة المرور"
              autoComplete="current-password" required disabled={loading}
              className="w-full border rounded-xl pr-10 px-4 py-3 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-colors text-lg mt-1"
          >
            {loading ? "جارٍ تسجيل الدخول..." : "دخول"}
          </button>
        </form>

        <p className="text-center text-gray-600 dark:text-gray-300 mt-5">
          ليس لديك حساب؟{" "}
          <Link to="/register" className="text-sky-600 font-semibold hover:underline">إنشاء حساب</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;