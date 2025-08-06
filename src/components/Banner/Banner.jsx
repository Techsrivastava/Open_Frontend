"use client"

import { useState } from "react"
import { useSwipeable } from "react-swipeable"

const banners = [
  {
    image: {
      sm: "https://res.cloudinary.com/djcodagvn/image/upload/v1748169085/char_dham_yatra_mobile_ypuobz.jpg",
      md: "https://res.cloudinary.com/djcodagvn/image/upload/v1748169115/char_dham_yatra_Medium_d9dnuh.jpg",
      lg: "https://res.cloudinary.com/djcodagvn/image/upload/v1748169139/char_dham_yatra_2_gbzjqr.jpg"
    }
  },
  {
    image: "/placeholder.svg?height=400&width=1155&query=scenic valley view with mountains and rivers",
    title: "Adventure Awaits",
    subtitle: "Explore pristine valleys and peaks",
  },
]

const Banner = () => {
  const [current, setCurrent] = useState(0)

  const handlers = useSwipeable({
    onSwipedLeft: () => setCurrent((prev) => (prev + 1) % banners.length),
    onSwipedRight: () => setCurrent((prev) => (prev - 1 + banners.length) % banners.length),
  })

  return (
    <div className="relative w-full max-w-screen-xl rounded-[9px] mx-auto flex justify-center p-5">
      {/* Swipeable Area */}
      <div
        {...handlers}
        className="rounded-[9px] relative h-[140px] xs:h-[160px] sm:h-[180px] md:h-[400px] lg:h-[200px] lg:w-[1155px] w-full cursor-grab active:cursor-grabbing"
      >
        {/* Small screens */}
        <img
          src={banners[current].image.sm}
          alt="Char Dham Yatra Mobile Banner"
          className="block md:hidden w-full h-full object-cover rounded-[9px] transition-all duration-500 ease-in-out"
        />
        {/* Medium screens */}
        <img
          src={banners[current].image.md}
          alt="Char Dham Yatra"
          className="hidden md:block lg:hidden w-full h-full object-cover rounded-[9px] transition-all duration-500 ease-in-out"
        />
        {/* Large screens */}
        <img
          src={banners[current].image.lg}
          alt="Char Dham Yatra"
          className="hidden lg:block w-full h-full object-cover rounded-[9px] transition-all duration-500 ease-in-out"
        />

        {/* Overlay Content */}
        <div className="absolute rounded-[9px] inset-0  flex flex-col justify-center items-center text-white text-center px-4">
          <h2 className="text-2xl md:text-4xl font-bold">{banners[current].title}</h2>
          <p className="text-sm md:text-xl mt-2">{banners[current].subtitle}</p>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === current ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Banner
