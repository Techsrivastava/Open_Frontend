"use client"

import { useState, useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import Banner2 from "../Banner2/banner2"

const VideoSlider = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentVideo, setCurrentVideo] = useState("")
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  const videos = [
    {
      title: "Char Dham Yatra Uttarakhand 2025 Complete Travel Guide",
      thumbnail: "https://i.ytimg.com/vi/3aJwtZwdDMw/maxresdefault.jpg",
      videoId: "3aJwtZwdDMw",
    },
    {
      title: "Char Dham Yatra | Kedarnath Badrinath Gangotri Yamunotri",
      thumbnail: "https://i.ytimg.com/vi/sULplDWRuFE/maxresdefault.jpg",
      videoId: "sULplDWRuFE",
    },
    {
      title: "Complete Guide to Char Dham Yatra: Everything You Need to Know",
      thumbnail: "https://i.ytimg.com/vi/IFWl1jEDaaM/maxresdefault.jpg",
      videoId: "IFWl1jEDaaM",
    },
    {
      title: "चार धाम यात्रा 2025 - 1 से 10 दिनों का कार्यक्रम | How to Plan Char Dham Yatra",
      thumbnail: "https://i.ytimg.com/vi/Bkv7RIVf8M4/maxresdefault.jpg",
      videoId: "Bkv7RIVf8M4",
    },
    {
      title: "Uttarakhand Char Dham Yatra Travel Guide",
      thumbnail: "https://i.ytimg.com/vi/zFerTYLgyKo/maxresdefault.jpg",
      videoId: "zFerTYLgyKo",
    },
    {
      title: "Char Dham Yatra: Complete Video | Swadesi Explore",
      thumbnail: "https://i.ytimg.com/vi/pz9K1mBmyOo/maxresdefault.jpg",
      videoId: "pz9K1mBmyOo",
    },
    {
      title: "Char Dham Yatra & Darshan, चार धाम यात्रा एवं दर्शन",
      thumbnail: "https://i.ytimg.com/vi/HoU2pMYBB8w/maxresdefault.jpg",
      videoId: "HoU2pMYBB8w",
    },
  ]

  const openModal = (videoId) => {
    setCurrentVideo(videoId)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setCurrentVideo("")
    setIsModalOpen(false)
  }

  return (
    <div className="bg-white py-12">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-sm text-gray-600 uppercase tracking-widest mb-1">VIDEOS</p>
          <h2 className="text-3xl font-bold">
            <span className="text-gray-800">Memories For </span>
            <span className="text-[#0E2D33]">Life</span>
          </h2>
        </div>

        <div className="relative video-slider-container">
          {/* Scoped styles instead of global */}
          <style>
            {`
              .video-slider-container .swiper-slide {
                transition: all 0.3s ease;
                opacity: 0.7;
                transform: scale(0.85);
              }
              .video-slider-container .swiper-slide-active {
                opacity: 1;
                transform: scale(1);
                z-index: 1;
              }
            `}
          </style>

          <button
            ref={prevRef}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md border border-gray-100"
            aria-label="Previous slide"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            ref={nextRef}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md border border-gray-100"
            aria-label="Next slide"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 6L15 12L9 18" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <Swiper
            modules={[Navigation, Autoplay]}
            centeredSlides={true}
            loop={true}
            loopAdditionalSlides={3}
            slidesPerView={3}
            spaceBetween={20}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 15,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 40,
              },
            }}
            className="py-4"
          >
            {videos.map((video, index) => (
              <SwiperSlide key={index}>
                <div
                  className="relative rounded-lg overflow-hidden shadow-sm cursor-pointer mx-auto"
                  style={{ width: "300px", height: "160px" }}
                  onClick={() => openModal(video.videoId)}
                >
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-black/40 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
            <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden">
              <button
                className="absolute top-4 right-4 text-white/70 hover:text-white z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50"
                onClick={closeModal}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${currentVideo}?autoplay=1&controls=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
      <Banner2 />
    </div>
  )
}

export default VideoSlider
