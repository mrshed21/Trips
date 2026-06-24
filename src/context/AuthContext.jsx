import { createContext, useContext, useState, useEffect, useCallback } from "react";

// These keys must match the ones used by src/services/api.js
const TOKEN_KEY = "token";
const USER_KEY = "user";

const AuthContext = createContext(null);

/**
 * AuthProvider
 *
 * This context is **state-only**. It does NOT call any backend endpoint.
 * The actual API requests (login / register / me) will be wired in their
 * respective pages/services later; those callers then hand the resulting
 * `{ token, user }` to `login()` so this provider can store the session.
 *
 * Responsibilities:
 *  - keep `user` + `token` in React state
 *  - persist them to localStorage so a page refresh keeps the user logged in
 *  - expose `isAuthenticated` and `isAdmin` derived flags
 *  - expose `login()`, `logout()`, `setUser()` helpers
 */
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUserState] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // Keep localStorage in sync whenever token/user change.
  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [user]);

  /**
   * Store a new session. Callers (e.g. the Login page after a successful
   * POST /api/auth/login) pass the token and user object returned by the API.
   */
  const login = useCallback((newToken, newUser) => {
    setToken(newToken);
    setUserState(newUser);
  }, []);

  /** Clear the current session from both state and localStorage. */
  const logout = useCallback(() => {
    setToken(null);
    setUserState(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  /** Update only the user object (e.g. after "update profile"). */
  const setUser = useCallback((updatedUser) => {
    setUserState(updatedUser);
  }, []);

  const isAuthenticated = Boolean(token);
  // The backend uses a `role` field with value "admin" | "user".
  const isAdmin = Boolean(user && user.role === "admin");

  const value = {
    user,
    token,
    isAuthenticated,
    isAdmin,
    login,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/** Custom hook to access the auth state from any component inside AuthProvider. */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return ctx;
};

export default AuthContext;