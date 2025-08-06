import { Swiper, SwiperSlide } from "swiper/react";
import {  Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const ImageCarousel = () => {
  const slides = [
    // { id: 1, img: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740074372/Trippy/dgzrthkrcabnsvmokzjr.png" },
    { id: 2, img: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1740075777/Trippy/tnc7boy1vi7ftjzk4lqj.png" },
    // { id: 3, img: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1739374199/Trippy/uykc8cdav7oztpzkvsjg.jpg" },
    // { id: 4, img: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1739374199/Trippy/uykc8cdav7oztpzkvsjg.jpg" },
    // { id: 5, img: "https://res.cloudinary.com/dayjs5sjj/image/upload/v1739374199/Trippy/uykc8cdav7oztpzkvsjg.jpg" },
  ];

  return (
    <div className="w-full h-[100vw]  sm:h-[450px] md:h-[450px] lg:h-[550px] relative">
      <Swiper
        modules={[ Pagination, Autoplay, EffectFade]}
       
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        effect="fade"
        className="w-full  h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative">
            <img
              src={slide.img}
              alt={`Slide ${slide.id}`}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageCarousel;
