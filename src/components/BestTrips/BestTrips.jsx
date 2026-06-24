
import Img1 from "../../assets/products/image2.jpg";
import Img2 from "../../assets/products/image3.jpg";
import Img3 from "../../assets/products/image4.webp";
import { FaStar } from "react-icons/fa";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "رحلة مريحة جداً",
    description:
"كانت الرحلة منظمة والباص نظيف ومريح،كما التزم السائق بموعد الانطلاق والوصول."  },
  {
    id: 2,
    img: Img2,
    title: "خدمة ممتازة ",
    description:
"حجزت التذكرة عبر الموقع خلال دقائق،وكانت تجربة السفر سهلة ومريحة."  },
  {
    id: 3,
    img: Img3,
    title: "  انصح بهذه المنصة ",
    description:
"أسعار مناسبة،ومواعيد دقيقة،ودعم العملاء كان متعاوناً طوال الرحلة."  },
];
const BestTrips= ({ handleOrderPopup }) => {
  return (
    <div className="py-14">
      <div className="container">
        {/* Header section */}
        <div className="text-left mb-24">
       
          <h1 data-aos="fade-up" className="text-3xl font-bold text-center">
   أفضل الرحلات
          </h1>
        
        </div>
        {/* Body section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
          {ProductsData.map((data, id) => (
            <div
              key={id}
              data-aos="zoom-in"
              className="rounded-2xl bg-slate-200 dark:bg-gray-800 hover:bg-blue-500/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px]"
            >
              {/* image section */}
              <div className="h-[100px]">
                <img
                  src={data.img}
                  alt=""
                  className="max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>
              {/* details section */}
              <div className="p-4 text-center">
                {/* star rating */}
                {/* <div className="w-full flex items-center justify-center gap-1">
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                </div> */}
                <h1 className="text-xl font-bold">{data.title}</h1>
                <p className="text-gray-500 group-hover:text-white duration-300 text-lg line-clamp-2">
                  {data.description}
                </p>
                {/* <button
                  className="bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary"
                  onClick={handleOrderPopup}
                >
                  Order Now
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestTrips;
