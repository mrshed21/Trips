import { BrowserRouter as Bro, Route, Routes, Navigate } from "react-router-dom";

import App from "./App";
import ContactUs from "./components/ContactUs/ContactUs";
import Trips from "./components/Trips/Trips";
import BestTrips from "./components/BestTrips/BestTrips";
import DetSlug from "./components/Trips/DetSlug";
import Details from "./components/Trips/Details";
import MainDashboard from "./components/Dashboard/Pages/MainDashboard";
import UsersList from "./components/Dashboard/Pages/Users/UsersList";
import AddnewUser from "./components/Dashboard/Pages/Users/AddNewUser";
import UpdateUser from "./components/Dashboard/Pages/Users/UpdateUser";

import ProductsList from "./components/Dashboard/Pages/Products/ProductsList";
import AddNewProduct from "./components/Dashboard/Pages/Products/AddNewProduct";
import UpdateProduct from "./components/Dashboard/Pages/Products/UpdateProduct";

import Testimonials from "./components/Testimonials/Testimonials";

import Login from "./components/login/Login";
import Register from "./components/login/Register";

import ChatBotPage from "./components/ChatBot/ChatBotPage";
import ChatPage from "./components/ChatBot/ChatPage";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

// ---------------------------------------------------------------------------
// Temporary placeholders for user-facing authenticated pages that have not been
// built yet. They exist so the route-protection layer is fully wired today;
// each will be replaced by a real page component in a later phase.
// ---------------------------------------------------------------------------
const MyBookingsPlaceholder = () => (
  <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
    صفحة حجوزاتي — قيد التنفيذ
  </div>
);

const ProfilePlaceholder = () => (
  <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
    صفحة الملف الشخصي — قيد التنفيذ
  </div>
);

const NotFound = () => <Navigate to="/" replace />;

const Router = () => {
  return (
    <Bro>
      <Routes>
        {/* ============================ PUBLIC ROUTES ============================ */}
        <Route path="/" element={<App />} />
        <Route path="/Trips" element={<Trips />} />
        <Route path="/BestTrips" element={<BestTrips />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/Details" element={<Details />} />
        {/* Note: kept as :brand to match the existing DetSlug implementation.
            Will become /Det/:id when DetSlug is rewired to the trips API. */}
        <Route path="/Det/:brand" element={<DetSlug />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/chatbot" element={<ChatBotPage />} />
        <Route path="/chat" element={<ChatPage />} />

        {/* ====================== USER PROTECTED ROUTES ========================= */}
        {/* Access requires an authenticated user (any role). */}
        <Route element={<ProtectedRoute />}>
          <Route path="/my-bookings" element={<MyBookingsPlaceholder />} />
          <Route path="/profile" element={<ProfilePlaceholder />} />
        </Route>

        {/* ====================== ADMIN PROTECTED ROUTES ======================== */}
        {/* Access requires an authenticated user whose role === "admin". */}
        <Route element={<AdminRoute />}>
          <Route path="/Dashboard" element={<MainDashboard />}>
            {/* Users management */}
            <Route path="/Dashboard/Users" element={<UsersList />} />
            <Route path="/Dashboard/Users/addnew" element={<AddnewUser />} />
            <Route path="/Dashboard/Users/Update/:id" element={<UpdateUser />} />

            {/* Trip management (currently the legacy "Products" CRUD — to be renamed) */}
            <Route path="/Dashboard/Products" element={<ProductsList />} />
            <Route
              path="/Dashboard/Products/addnew"
              element={<AddNewProduct />}
            />
            <Route
              path="/Dashboard/Products/Update/:id"
              element={<UpdateProduct />}
            />
          </Route>
        </Route>

        {/* ================================ 404 ================================= */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Bro>
  );
};

export default Router;