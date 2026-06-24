import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * AdminRoute
 *
 * Wraps a group of routes that require an authenticated ADMIN user.
 *
 * Behavior:
 *  - If NOT authenticated -> redirect to /login.
 *  - If authenticated but role !== "admin" -> redirect to / (home).
 *  - If authenticated admin -> render nested routes via <Outlet />.
 *
 * Usage (later, in Router.jsx):
 *   <Route element={<AdminRoute />}>
 *     <Route path="/Dashboard/*" element={<MainDashboard />} />
 *   </Route>
 */
const AdminRoute = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;