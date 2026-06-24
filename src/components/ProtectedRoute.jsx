import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * ProtectedRoute
 *
 * Wraps a group of routes that require an authenticated user.
 *
 * Behavior:
 *  - If the user is NOT authenticated -> redirect to /login.
 *  - If authenticated -> render the nested routes via <Outlet />.
 *
 * Usage (later, in Router.jsx):
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/my-bookings" element={<MyBookings />} />
 *   </Route>
 */
const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;