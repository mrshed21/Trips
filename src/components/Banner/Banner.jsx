import React from "react";
import BannerImg from "../../assets/products/image2.jpg";
// import { GrSecure } from "react-icons/gr";
// import { IoFastFood } from "react-icons/io5";
// import { GiFoodTruck } from "react-icons/gi";
import { FaTicketAlt,FaTags,FaMoneyBillWave } from "react-icons/fa";

const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* image section */}
          <div data-aos="zoom-in">
            <img
              src={BannerImg}
              alt=""
              className="max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover"
            />
          </div>

          {/* text details section */}
          <div className="flex flex-col justify-center gap-6 sm:pt-0">
            <h1 data-aos="fade-up" className="text-3xl sm:text-4xl font-bold">
        خصومات تصل إلى 40% على جميع رحلات
            </h1>
            <p
              data-aos="fade-up"
              className="text-xl text-blue-400 tracking-wide leading-5"
            >
احجز تذكرتك الان واستفد من عروض وخصومات مميزة على رحلات البولمانات بين محافظات لفترة محدودة واحجز مقعدك بأفضل سعر.            </p>
            <div className="flex flex-col gap-4">
              <div data-aos="fade-up" className="flex items-center gap-4">
                <FaTicketAlt className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-violet-400" />
                <p>وفر اكتر مع كل رحلة  </p>
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <FaTags className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-orange-100 dark:bg-orange-400" />
                <p>حجوزات فورية بأسعار مخفضة</p>
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <FaMoneyBillWave className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-green-100 dark:bg-green-400" />
                <p>   أسعار منافسة وتوفير أكبر</p>
              </div>
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
