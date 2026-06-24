import React from "react";
import Slider from "react-slick";

const TestimonialData = [
  {
    id: 1,
    name: "أحمد",
    text: "خدمة ممتازة وأسعار مناسبة، وسأعتمد على الموقع في رحلاتي القادمة بين المحافظات.",
    img: "",
  },
  {
    id: 2,
    name: "تالا",
    text: "الموقع سهل الاستخدام، وتمكنت من حجز تذكرتي واختيار المقعد المناسب بكل سهولة.",
    img: "",
  },
  {
    id: 3,
    name: " جودي",
    text: "استمتعت برحلة مريحة وآمنة، وكانت مواعيد الانطلاق والوصول دقيقة جداً",
    img: "",
  },
  {
    id: 4,
    name: "محمد",
    text: "انصح بهل المنصة لكل المسافرين ،خدمات ممتازة وراحة وأمان",
    img: "",
  },
];

const Testimonials = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="py-10 mb-10">
      <div className="container">
        {/* header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-xl text-primary">
        بعض تعليقات عملاؤنا
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            التقييمات
          </h1>
          <p data-aos="fade-up" className="text-lg text-gray-400">
          لدينا سجل كامل برضا العملاء ،إليكم مجموعة من تقييماتهم حول الرحلاتنا والخدماتنا
          </p>
        </div>

        {/* Testimonial cards */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialData.map((data, id) => (
              <div className="my-6" key={id}>
                <div className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-gray-800 hover:bg-blue-500/70 bg-gray-300 relative">
                  <div className="mb-4">
                    {/* <img
                      src={data.img}
                      alt=""
                      className="rounded-full w-20 h-20"
                    /> */}
                    <img
        src={`https://randomuser.me/api/portraits/${id % 2 === 0 ? 'men' : 'women'}/${Math.floor(Math.random() * 90)}.jpg`}
        alt={`${data.img}'s avatar`}
        className="rounded-full w-20 h-20 object-cover"
      />
                  </div>    <div className="text-2xl">⭐️⭐️⭐️⭐️⭐️</div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-3">
                      <p className=" text-gray-500">{data.text}</p>
                      <h1 className="text-xl text-center font-bold text-black/80 dark:text-light">
                        {data.name}
                      </h1>
                    </div>
                  </div>
                  <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                    ,,
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
