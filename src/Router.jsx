import { BrowserRouter as Bro, Route, Routes } from "react-router-dom";

import App from "./App";
// import Hero from "./src/components/Hero/Hero";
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

import Banner from "./components/Banner/Banner";
import Navbar from "./components/Navbar/Navbar";
import Popup from "./components/Popup/Popup";
import Subscribe from "./components/Subscribe/Subscribe";

import Login from "./components/login/Login";
import Register from "./components/login/Register";

import ChatBotPage from "./components/ChatBot/ChatBotPage";
import ChatPage from "./components/ChatBot/ChatPage";
const Router = () => {
  return (
    <Bro>
      <Routes>
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/" element={<App />} />
        <Route path="/Trips" element={<Trips />} />
        <Route path="/BestTrips" element={<BestTrips />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/Details" element={<Details />} />
        <Route path="/Det/:brand" element={<DetSlug />} />

        <Route path="/banner" element={<Banner />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/popup" element={<Popup />} />
        <Route path="/subscribe" element={<Subscribe />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/chatbot" element={<ChatBotPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/Dashboard" element={<MainDashboard />}>
          {/* Users */}
          <Route path="/Dashboard/Users" element={<UsersList />} />
          <Route path="/Dashboard/Users/addnew" element={<AddnewUser />} />
          <Route path="/Dashboard/Users/Update/:id" element={<UpdateUser />} />

          {/* Products */}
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
      </Routes>
    </Bro>
  );
};
export default Router;
