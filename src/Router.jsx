import { BrowserRouter as Bro, Route, Routes, Navigate } from "react-router-dom";

import PageLayout from "./components/Layout/PageLayout";
import App from "./App";
import ContactUs from "./components/ContactUs/ContactUs";
import BestTrips from "./components/BestTrips/BestTrips";
import DetSlug from "./components/Trips/DetSlug";
import Details from "./components/Trips/Details";
import Testimonials from "./components/Testimonials/Testimonials";

import MainDashboard from "./components/Dashboard/Pages/MainDashboard";
import UsersList from "./components/Dashboard/Pages/Users/UsersList";
import AddnewUser from "./components/Dashboard/Pages/Users/AddNewUser";
import UpdateUser from "./components/Dashboard/Pages/Users/UpdateUser";
import ProductsList from "./components/Dashboard/Pages/Products/ProductsList";
import AddNewProduct from "./components/Dashboard/Pages/Products/AddNewProduct";
import UpdateProduct from "./components/Dashboard/Pages/Products/UpdateProduct";

import Login from "./components/login/Login";
import Register from "./components/login/Register";

import ChatBotPage from "./components/ChatBot/ChatBotPage";
import ChatPage from "./components/ChatBot/ChatPage";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import BookingPage from "./components/Booking/BookingPage";
import MyBookings from "./components/Profile/MyBookings";
import Profile from "./components/Profile/Profile";

const NotFound = () => <Navigate to="/" replace />;

const Router = () => (
  <Bro>
    <Routes>
      {/* ── All public + user pages share PageLayout (Navbar included) ── */}
      <Route element={<PageLayout />}>
        <Route path="/" element={<App />} />
        <Route path="/Trips" element={<Details />} />
        <Route path="/BestTrips" element={<BestTrips />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/Details" element={<Details />} />
        <Route path="/Det/:brand" element={<DetSlug />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chatbot" element={<ChatBotPage />} />
        <Route path="/chat" element={<ChatPage />} />

        {/* ── Protected user routes ── */}
        <Route element={<ProtectedRoute />}>
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      {/* ── Admin dashboard — has its own Sidebar layout, no PageLayout ── */}
      <Route element={<AdminRoute />}>
        <Route path="/Dashboard" element={<MainDashboard />}>
          <Route path="/Dashboard/Users" element={<UsersList />} />
          <Route path="/Dashboard/Users/addnew" element={<AddnewUser />} />
          <Route path="/Dashboard/Users/Update/:id" element={<UpdateUser />} />
          <Route path="/Dashboard/Products" element={<ProductsList />} />
          <Route path="/Dashboard/Products/addnew" element={<AddNewProduct />} />
          <Route path="/Dashboard/Products/Update/:id" element={<UpdateProduct />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </Bro>
);

export default Router;
