"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import { useEffect, useRef } from "react"
import { FaMapMarkerAlt, FaCalendarAlt, FaInfoCircle } from "react-icons/fa"

const charDhamNews = [
  {
    icon: <FaCalendarAlt className="text-white" />,
    text: "Kedarnath Dham opened on May 2, 2025 at 7:00 AM.",
    type: "opening",
  },
  {
    icon: <FaCalendarAlt className="text-white" />,
    text: "Badrinath Dham opened on May 4, 2025 at 6:00 AM.",
    type: "opening",
  },
  {
    icon: <FaCalendarAlt className="text-white" />,
    text: "Yamunotri & Gangotri Dham opened on April 30, 2025 (Akshaya Tritiya).",
    type: "opening",
  },
  {
    icon: <FaInfoCircle className="text-white" />,
    text: "Char Dham registration is mandatory – Register at badrinath-kedarnath.gov.in.",
    type: "info",
  },
  {
    icon: <FaInfoCircle className="text-white" />,
    text: "Govt blocks 51 fake websites & 111 numbers in heli booking scam crackdown.",
    type: "info",
  },
  {
    icon: <FaInfoCircle className="text-white" />,
    text: "Helicopter services available from Sonprayag to Kedarnath.",
    type: "info",
  },
  {
    icon: <FaInfoCircle className="text-white" />,
    text: "Weather alert: Fresh snowfall in Kedarnath & Hemkund Sahib, carry woolens.",
    type: "info",
  },
  {
    icon: <FaCalendarAlt className="text-white" />,
    text: "Over 17.17 lakh pilgrims visited in the first 30 days of Char Dham Yatra 2025.",
    type: "opening",
  },
  {
    icon: <FaInfoCircle className="text-white" />,
    text: "IRCTC launches special Bharat Gaurav train with heli ride to Kedarnath from Nagpur.",
    type: "info",
  },
  {
    icon: <FaMapMarkerAlt className="text-white" />,
    text: "Guptkashi to Sonprayag road status unchanged – No new widening update.",
    type: "location",
  },
];

const DestinationCarousel = () => {
  const swiperRef = useRef(null)

  useEffect(() => {
    if (swiperRef.current) {
      const swiperWrapper = swiperRef.current.querySelector(".swiper-wrapper")
      if (swiperWrapper) {
        swiperWrapper.style.transitionTimingFunction = "linear"
      }
    }
  }, [])

  return (
    <div className="w-full  overflow-hidden">
      <section className="bg-gradient-to-r from-[#0E2D33] to-[#FF8744] h-10 relative" ref={swiperRef}>
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent"></div>
        
        {/* Animated border */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-pulse"></div>
        
        {/* Inline style for Swiper container */}
        <style>
          {`
            .swiper-wrapper {
              transition-timing-function: linear !important;
            }
            .news-item {
              transition: all 0.3s ease;
              position: relative;
              overflow: hidden;
            }
            .news-item::before {
              content: '';
              position: absolute;
              top: 0;
              left: -100%;
              width: 100%;
              height: 100%;
              background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
              transition: 0.5s;
            }
            .news-item:hover::before {
              left: 100%;
            }
            .news-item:hover {
              transform: translateY(-2px);
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }
            .icon-container {
              position: relative;
              overflow: hidden;
            }
            .icon-container::after {
              content: '';
              position: absolute;
              top: -50%;
              left: -50%;
              width: 200%;
              height: 200%;
              background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
              opacity: 0;
              transition: 0.3s;
            }
            .icon-container:hover::after {
              opacity: 1;
            }
          `}
        </style>
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          speed={10000}
          loop={true}
          slidesPerView="auto"
          allowTouchMove={false}
          spaceBetween={4}
        >
          {charDhamNews.concat(charDhamNews).map((news, index) => (
            <SwiperSlide key={index} className="w-auto">
              <div className={`news-item px-3 py-2 rounded-full flex items-center gap-3`}>
                <div className="icon-container w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  {news.icon}
                </div>
                <p className="text-white text-sm md:text-base font-medium whitespace-nowrap">
                  {news.text}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  )
}

export default DestinationCarousel

