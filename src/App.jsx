import React from "react";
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

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);

  React.useEffect(() => {
    AOS.init({ offset: 100, duration: 800, easing: "ease-in-sine", delay: 100 });
    AOS.refresh();
  }, []);

  return (
    <>
      <Hero />
      <Trips />
      <BestTrips />
      <Banner />
      <Subscribe />
      <Testimonials />
      <ContactUs />
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </>
  );
};

export default App;
