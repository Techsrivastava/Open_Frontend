import { useState } from "react";
import { useSwipeable } from "react-swipeable";
import bannerVideo from '../../assets/670208ba6e424.mp4';

const banners = [
  {
    video: bannerVideo,
    image: '',
    title: '',
    subtitle: '',
  },
  {
    image: '',
    title: '',
    subtitle: '',
  },
];

const Banner2 = () => {
  const [current, setCurrent] = useState(0);

  const handlers = useSwipeable({
    onSwipedLeft: () => setCurrent((prev) => (prev + 1) % banners.length),
    onSwipedRight: () =>
      setCurrent((prev) => (prev - 1 + banners.length) % banners.length),
  });

  return (
    <div className="relative w-full max-w-screen-xl rounded-[9px]  mx-auto flex justify-center p-5">
      {/* Swipeable Area */}
      <div
        {...handlers}
        className="rounded-[9px] relative  h-[180px] md:h-[400px] lg:h-[250px] lg:w-[1155px] w-full"
      >
        {/* Banner Image */}
        {banners[current].video ? (
          <video src={banners[current].video} autoPlay loop muted playsInline className="w-full h-full object-cover rounded-[9px] transition-all duration-500 ease-in-out" />
        ) : (
          <img
            src={banners[current].image}
            alt="Banner"
            className="w-full   h-full object-cover rounded-[9px] transition-all duration-500 ease-in-out"
          />
        )}

        {/* Overlay Content */}
        <div className="absolute rounded-[9px] inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white text-center px-4">
          <h2 className="text-2xl md:text-4xl font-bold">{banners[current].title}</h2>
          <p className="text-sm md:text-xl mt-2">{banners[current].subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default Banner2;
