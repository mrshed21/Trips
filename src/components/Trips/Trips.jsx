import React from "react";
import Img1 from "../../assets/products/image1.jpg";
import Img2 from "../../assets/products/image2.jpg";
import Img3 from "../../assets/products/image3.jpg";
import Img4 from "../../assets/products/image4.webp";

import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa6";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "رحلة دمشق - حلب",
    title2: "انطلاق 8:00 صباحاً __ الوصول 12:00 ضهراً" ,
    color: "Blue/ 10$",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: " رحلة دمشق - طرطوس",
    title2: "انطلاق 9:00 صباحاً __ الوصول 1:30 ضهراً" ,
    color: "Black/ 12$",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "رحلة حمص - حماة",
    title2: "انطلاق 10:30 صباحاً __ الوصول 2:00 ضهراً" ,
    color: "White/ 17$",
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "رحلة حلب - طرطوس",
    title2: "انطلاق 12:00 ضهراً __ الوصول 4:00 عصراً" ,
    color: "Red/ 15$",
    aosDelay: "450",
  },
];

const Trips = () => {
  return (
    <div className="mt-14 mb-12 ">
      <div className="">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-3xl text-sky-600">
           رحلاتنا بين المحافظات
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            احجز تذكرتك بسهولة وسافر بأمان و راحة
          </h1>
          <p data-aos="fade-up" className="text-2xl text-gray-600">
        نوفر لكم رحلات بولمان حديثة ومكيفة تربط بين مختلف المحافظات،مع امكانية الاطلاع على مواعيد الانطلاق والوصول،اختيار المقعد المناسب،والحجز الإلكتروني السريع في أي وقت.
          </p>
        </div>
        {/* Body section */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center gap-8">
            {/* card section */}
            {ProductsData.map((data) => (
              <div
                data-aos="fade-up"
                data-aos-delay={data.aosDelay}
                key={data.id}
                className="space-y-3"
              >
                <img
                  src={data.img}
                  alt=""
                  className="h-[320px] w-[350px] object-cover rounded-md"
                />
                <div>
                  <h3 className="font-semibold">{data.title}</h3>
                  <p className="text-sm text-gray-600">{data.color}</p>
                  <div className="flex items-center gap-1">
                    <span>{data.title2}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* view all button */}
          <div className="flex justify-center">
            <Link
              to="/Details"
              className="bg-gradient-to-br from-blue-700 hover:bg-amber-400  text-center  text-xl mt-14 cursor-pointer text-white py-4 px-7 rounded-xl"
            >
      المزيد من الرحلات
            </Link>
            <Link
              to="/.."
              className=" font-bold text-2xl sm:text-3xl flex gap-2"
            ></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trips;
