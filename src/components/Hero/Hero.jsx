import React from "react";
import Image1 from "../../assets/folder-image/imageHome.png";
import Image2 from "../../assets/folder-image/Special offer.png";
import Slider from "react-slick";
import { Link } from "react-router-dom";

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: " منصتك الأولى لحجز تذاكر البولمانات",
    description:"احجز تذكرتك إلى أي محافظة خلال دقائق واستعرض مواعيد الرحلات وأسعارها واختر مقعدك بسهولة وساتمتع بتجربة حجز مريحة وخدمة متاحة على مدار ساعة. "
    
  },

  {
    id: 2,
    img: Image2,
    title: "احجز رحلتك بين المحافظات بكل سهولة وأمان  ",
    description:
       "احجز تذاكر الباصات بين جميع المحافظات بأفضل الأسعار وأسرع خدمة  .",
  },
];

const Hero = ({ handleOrderPopup }) => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-blue-50 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200 ">
      {/* background pattern */}
      <div className="h-[850px] w-[330px] bg-neutral-180/40 absolute -top-2/3 right-100 rounded-3xl rotate-45 -z[8]"></div>
      {/* hero section */}
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          {ImageList.map((data, id) => (
            <div key={id} className="px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {/* text content section */}
                <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-right order-2 sm:order-1 relative z-10">
                  <h1
                    data-aos="zoom-out"
                    data-aos-duration="500"
                    data-aos-once="true"
                    className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-snug"
                  >
                    {data.title}
                  </h1>
                  <p
                    data-aos="fade-up"
                    data-aos-duration="500"
                    data-aos-delay="100"
                    className="text-base sm:text-xl text-gray-600 dark:text-gray-300"
                  >
                    {data.description}
                  </p>
                  <div
                    data-aos="fade-up"
                    data-aos-duration="500"
                    data-aos-delay="300"
                  >
                    <button
                      // onClick={handleOrderPopup}
                    >
                 
                    </button>
                  </div>
                </div>
                   <div >
                 
              <Link className="butChat  bg-gradient-to-r from-blue-600 hover:bg-amber-400 hover:scale-105 duration-200 text-black  py-5 px-8 rounded-3xl" to={"/chat"}>ChatBot</Link>
                {/* image section */}
                <div className="order-1 sm:order-2">
                  <div
                    data-aos="zoom-in"
                    data-aos-once="true"
                    className="relative z-10"
                  >
                    <img
                      src={data.img}
                      alt=""
                      className="w-[400px] h-[300px] sm:h-[500px] sm:w-[600PX] sm:scale-105 lg:scale-120 object-contain mx-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Hero;
