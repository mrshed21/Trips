import axios from "axios";

// Shared localStorage keys so they stay consistent with the AuthContext
export const TOKEN_KEY = "token";
export const USER_KEY = "user";

/**
 * Pre-configured axios instance used by every service in the app.
 *
 * - baseURL comes from Vite env (`.env` / `.env.example`).
 * - 10s timeout to avoid hanging requests.
 * - Request interceptor injects the Bearer token from localStorage when present.
 * - Response interceptor unwraps `response.data` so callers receive the JSON
 *   body directly, and handles 401 by clearing the session + redirecting to /login.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ---- Request interceptor: attach Authorization header ----
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---- Response interceptor: unwrap data + handle 401 ----
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      // Clear stale token but do NOT force-redirect here.
      // Public pages should stay accessible without login.
      // ProtectedRoute / AdminRoute handle redirecting auth-required pages.
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }

    return Promise.reject(error);
  }
);

export default api;