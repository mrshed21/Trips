import React from "react";
import Banner from "../../assets/website/imageBlue.png";

const BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

const Subscribe = () => {
  return (
    
    <div
      data-aos="zoom-in"
      className="mb-20 bg-gray-100 dark:bg-blue-600 text-white "
      style={BannerImg}>
      <div className="container backdrop-blur-sm py-10">
        <div className="space-y-6 max-w-xl mx-auto">
          <h1 className="text-2xl !text-center sm:text-left sm:text-4xl font-semibold">
احصل على إشعارات بالرحلات الجديدة
         
          </h1>
          <div  className="text-black">
 <input
            data-aos="fade-up"
            type="text"
            placeholder="أدخل بريد الإلكتروني"
            className="w-full p-3"
          />
          </div>
                   <button className="bg-gradient-to-br from-blue-700 hover:bg-amber-400 w-12 text-base" >ارسال</button>

        </div>
      </div>
    </div>
  );
};

export default Subscribe;
