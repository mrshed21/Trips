import React from "react";
import ContactUsLogo from "../../assets/website/logo.jpg";
import Banner from "../../assets/website/footer-pattern.png";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

const BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

const ContactUsLinks = [
  {
    title: "الرئيسية",
    link: "/",
  },
  {
    title: "الرحلات",
    link: "/Trips",
  },
  {
    title: " افضل رحلات",
    link: "/BestTrips",
  },

  {
    title: " تواصل معنا",
    link: "/ContactUs",
  },
];

const ContactUs = () => {
  return (
    <div style={BannerImg} className="text-white ">
      <div className="container">
        <div data-aos="zoom-in" className="grid md:grid-cols-3 pb-44 pt-5">
      

          {/* ContactUs Links */}
          <div className=" text-xl font-bold grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">
            <div>
              <div className="py-8 px-4">
                <h1 className="sm:text-xl text-xl font-bold sm:text-left text-justify mb-3">
                  روابط 
                </h1>
                <ul className="flex flex-col gap-3">
                  {ContactUsLinks.map((link) => (
                    <li
                      className="cursor-pointer hover:text-primary hover:translate-x-1 duration-300 text-gray-200"
                      key={link.title}
                    >
                      <span>{link.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <div className="py-8 px-4">
                <h1 className="sm:text-xl text-xl font-bold sm:text-left text-justify mb-3">
                  Links
                </h1>
                <ul className="flex flex-col gap-3">
                  {ContactUsLinks.map((link) => (
                    <li
                      className="cursor-pointer hover:text-primary hover:translate-x-1 duration-300 text-gray-200"
                      key={link.title}
                    >
                      <span>{link.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* social links */}

            <div>            
                  <h1 className="text-xl font-bold text-justify ">تابعنا على</h1>

              <div className="flex items-center gap-3 mt-6 ">
                <a href="#">
                  <FaInstagram className="text-3xl hover:text-primary " />
                </a>
                <a href="#">
                  <FaFacebook className="text-3xl hover:text-primary" />
                </a>
                <a href="#">
                  <FaLinkedin className="text-3xl hover:text-primary" />
                </a>
              </div>
              <div className="mt-6">
                <div className="flex items-center gap-3">
                  <FaLocationArrow />
                  <p>سوريا - دمشق</p>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <FaMobileAlt />
                  <p> 915510224 963+</p>
                  
                </div>
              </div>
            </div>                  <p className="pFoter"> رحلات المحافظات - جميع الحقوق محفوظة 2026@ </p>

          </div>    {/* company details */}
          <div className="py-8 px-4 ">
            <h1 className="sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3 flex items-center gap-3">
              <img src={ContactUsLogo} alt="" className="max-w-[50px]" />
            رحلات المحافظات
            </h1>
            <p className="text-primary">حجز تذاكر البولمانات عبر جميع المحافظات</p>
            <p>
نوفر لكم حجز تذاكر البولمانات بسهولة وأمان بين مختلف المحافظات،مع إمكانية اختيار المقعد ومتابعة مواعيد الرحلات بكل سهولة.            </p>
      <div className="text-amber-400 py-8 gap-16 flex items-center mt-6 text-xl font-bold ">
         <p>تذاكر إلكترونية فورية</p> 
       <p>  حجز امن وموثوق</p>           </div>
 
        <div className="text-amber-400 gap-16 flex items-center mt-6 text-xl font-bold "> 
       <p>    اختيار المقعد</p> 
       <p>    دعم فني 24/7</p> </div>
          </div>
        </div>
      </div>
    </div>
  );
};



export default ContactUs;
