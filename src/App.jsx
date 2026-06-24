import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Trips from "./components/Trips/Trips";
import AOS from "aos";
import "aos/dist/aos.css";
import BestTrips from "./components/BestTrips/BestTrips";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import ContactUs from "./components/ContactUs/ContactUs";
import Popup from "./components/Popup/Popup";
import Details from "./components/Trips/DetSlug";

import ChatbotIcon from "./components/ChatBot/Chatbotlcon";
import ChatForm from "./components/ChatBot/ChatForm";
import ChatMessage from "./components/ChatBot/ChatMessage";

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar handleOrderPopup={handleOrderPopup} />
      <Hero handleOrderPopup={handleOrderPopup} />
      <Trips />
      <BestTrips handleOrderPopup={handleOrderPopup} />
      <Banner />
      <Subscribe />
      {/* <Products /> */}
      <Testimonials />
      <ContactUs />
      <Details />

      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </div>
  );
};

export default App;
