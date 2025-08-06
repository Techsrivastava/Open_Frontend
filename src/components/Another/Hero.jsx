"use client"
import { Button } from "../ui/button"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules"
import { useState, useCallback, useMemo, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Mountain, MapPin, Calendar, Users } from "lucide-react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/effect-coverflow"

// Type definitions removed for JavaScript compatibility
/**
 * @typedef {Object} Slide
 * @property {string|number} id
 * @property {string} image
 * @property {string} title
 * @property {string} subtitle
 * @property {string} [buttonText]
 * @property {string} [buttonLink]
 * @property {string} [bgImage]
 * @property {string} [alt]
 * @property {string} [difficulty]
 * @property {string} [duration]
 * @property {string} [elevation]
 */

/**
 * @typedef {Object} HeroSectionProps
 * @property {Slide[]} [slides]
 * @property {number} [autoplayDelay]
 * @property {string} [className]
 * @property {(height: number) => void} [onHeightChange]
 */

const expeditionSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&q=60",
    bgImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&q=60",
    title: "Mock Everest Base Camp",
    subtitle: "Experience the thrill of Everest with our mock expedition.",
    buttonText: "Book Expedition",
    buttonLink: "#",
    alt: "Valley of Flowers trekking route",
    difficulty: "Moderate",
    duration: "6 Days",
    elevation: "3,658m",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&q=60",
    bgImage: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&q=60",
    title: "K2 Adventure",
    subtitle: "Experience the perfect winter trek with snow-capped peaks and stunning sunrise views",
    buttonText: "Explore Trek",
    buttonLink: "#",
    alt: "Kedarkantha mountain trekking",
    difficulty: "Easy",
    duration: "5 Days",
    elevation: "3,800m",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&q=60",
    bgImage: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&q=60",
    title: "Mock Amazon Rainforest",
    subtitle: "Journey through the hanging valley known as the 'Valley of Gods' in Garhwal Himalayas",
    buttonText: "Join Expedition",
    buttonLink: "#",
    alt: "Har Ki Dun valley expedition",
    difficulty: "Moderate",
    duration: "7 Days",
    elevation: "3,566m",
  },
]

// Utility to debounce a function
const debounce = (func, wait) => {
  let timeout
  return (...args) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export default function ModernHeroSection({
  slides: propSlides,
  autoplayDelay = 5000,
  className = "",
  onHeightChange,
}) {
  const [slides, setSlides] = useState(propSlides || [])
  const [activeSlide, setActiveSlide] = useState(0)
  const [swiperInstance, setSwiperInstance] = useState(null)
  const [isMounted, setIsMounted] = useState(false)
  const heroRef = useRef(null)

  // Fetch only expeditions from backend
  useEffect(() => {
    async function fetchExpeditions() {
      try {
        const res = await fetch(
          "https://openbacken-production.up.railway.app/api/packages/category/expeditions"
        )
        const data = await res.json()
        if (data?.data && Array.isArray(data.data)) {
          // Filter only category "Expeditions" (extra safety, in case API returns more)
          const expeditions = data.data.filter(
            (pkg) =>
              pkg.category &&
              pkg.category.name &&
              pkg.category.name.toLowerCase() === "expeditions"
          )
          // Map top 3 expeditions to slide format
          const top3 = expeditions
            .slice(0, 3)
            .map((pkg) => ({
              id: pkg._id,
              image: pkg.images?.gallery?.[0] || pkg.images?.cardImage || "/placeholder.svg",
              bgImage: pkg.images?.gallery?.[0] || pkg.images?.cardImage || "/placeholder.svg",
              title: pkg.name,
              subtitle: pkg.overview || pkg.description,
              buttonText: "View Expedition",
              buttonLink: `/expeditions/${pkg.slug}`,
              alt: pkg.name,
              difficulty:
                pkg.trekInfo?.find(
                  (info) =>
                    info.title?.toLowerCase() === "difficulty" ||
                    info.title?.toLowerCase() === "grade"
                )?.value || "",
              duration: pkg.duration ? `${pkg.duration} Days` : "",
              elevation:
                pkg.trekInfo?.find(
                  (info) =>
                    info.title?.toLowerCase() === "altitude" ||
                    info.title?.toLowerCase() === "maximum altitude"
                )?.value || "",
            }))
          setSlides(top3)
        }
      } catch (e) {
        setSlides(propSlides || [])
      }
    }
    fetchExpeditions()
    // eslint-disable-next-line
  }, [])

  const currentSlide = useMemo(() => {
    return slides[activeSlide] || slides[0] || expeditionSlides[0]
  }, [slides, activeSlide])

  // Debounced height update
  const updateHeight = useCallback(
    debounce(() => {
      if (heroRef.current && onHeightChange) {
        onHeightChange(heroRef.current.offsetHeight)
      }
    }, 100),
    [onHeightChange]
  )

  // Handle client-side mounting
  useEffect(() => {
    setIsMounted(true)
    updateHeight()
    window.addEventListener("resize", updateHeight)
    return () => window.removeEventListener("resize", updateHeight)
  }, [updateHeight])

  // Preload first slide image
  useEffect(() => {
    const preloadImage = new Image()
    preloadImage.src = slides[0]?.bgImage || slides[0]?.image || expeditionSlides[0].image
  }, [slides])

  const handleSlideChange = useCallback((swiper) => {
    setActiveSlide(swiper.realIndex)
  }, [])

  const handlePrevSlide = useCallback(() => {
    swiperInstance?.slidePrev()
  }, [swiperInstance])

  const handleNextSlide = useCallback(() => {
    swiperInstance?.slideNext()
  }, [swiperInstance])

  const getDifficultyColor = useCallback((difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-green-500/30 text-green-200 border-green-500/50"
      case "moderate":
        return "bg-yellow-500/30 text-yellow-200 border-yellow-500/50"
      case "challenging":
        return "bg-orange-500/30 text-orange-200 border-orange-500/50"
      case "extreme":
        return "bg-red-500/30 text-red-200 border-red-500/50"
      default:
        return "bg-[#0E2D33] text-blue-200 border-blue-500/50"
    }
  }, [])

  // Memoized slide content to prevent unnecessary re-renders
  const SlideContent = useMemo(() => {
    return slides.map((slide, index) => {
      const isActive = index === activeSlide
      return (
        <SwiperSlide key={slide.id} className="!w-72 sm:!w-80 lg:!w-96">
          <div
            className={`relative h-full rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 ${
              isActive ? "scale-105 ring-2 ring-white/30" : "scale-95 hover:scale-100"
            }`}
          >
            <div className="aspect-[3/4] relative w-full">
              <img
                src={slide.image || "/placeholder.svg?height=400&width=300"}
                alt={slide.alt || slide.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                loading={index === activeSlide ? "eager" : "lazy"}
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 text-white">
                <h3 className="font-bold text-base lg:text-lg mb-2 line-clamp-1">{slide.title}</h3>
                <p className="text-sm text-gray-200 mb-3 line-clamp-2">{slide.subtitle}</p>
                <div className="flex gap-2 flex-wrap">
                  {slide.difficulty && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(slide.difficulty)}`}
                    >
                      {slide.difficulty}
                    </span>
                  )}
                  {slide.duration && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-white/20 text-white">
                      {slide.duration}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      )
    })
  }, [slides, activeSlide, getDifficultyColor])

  if (!slides.length) {
    return (
      <section className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 pt-16 md:pt-0">
        <div className="text-center text-white">
          <Mountain className="w-16 h-16 mx-auto mb-4 text-slate-400" />
          <h1 className="text-4xl font-bold mb-4">No expeditions available</h1>
          <p className="text-slate-300">Please check back later for amazing adventures</p>
        </div>
      </section>
    )
  }

  // Progressive loading fallback
  if (!isMounted) {
    return (
      <section className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 pt-16 md:pt-0">
        <div className="text-center text-white">
          <Mountain className="w-16 h-16 mx-auto mb-4 text-slate-400 animate-pulse" />
          <p className="text-slate-300">Loading adventures...</p>
        </div>
      </section>
    )
  }

  return (
    <section ref={heroRef} className={`w-full min-h-screen pt-16 md:pt-0 relative overflow-hidden ${className}`}>
      {/* Preload first slide */}
      <link rel="preload" as="image" href={currentSlide.bgImage || currentSlide.image} />
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={currentSlide.bgImage || currentSlide.image}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center py-0 mb-8 md:py-0 lg:py-0">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center h-full py-20">
            {/* Left Content */}
            <div className="text-center lg:text-left space-y-6">
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {currentSlide.difficulty && (
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold border ${getDifficultyColor(currentSlide.difficulty)}`}
                  >
                    <Mountain className="w-4 h-4 inline mr-1" />
                    {currentSlide.difficulty}
                  </span>
                )}
                {currentSlide.duration && (
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-white/20 text-white border border-white/30">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    {currentSlide.duration}
                  </span>
                )}
                {currentSlide.elevation && (
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-white/20 text-white border border-white/30">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    {currentSlide.elevation}
                  </span>
                )}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {currentSlide.title}
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto lg:mx-0">{currentSlide.subtitle}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                {currentSlide.buttonText && currentSlide.buttonLink && (
                  <a href={currentSlide.buttonLink}>
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-[#0E2D33] text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {currentSlide.buttonText}
                    </Button>
                  </a>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300"
                >
                  <Users className="w-5 h-5 mr-2" />
                  View Details
                </Button>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-6 pt-8">
                <div className="flex gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => swiperInstance?.slideToLoop(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === activeSlide ? "bg-white w-8" : "bg-white/50 w-2 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrevSlide}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all duration-300"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextSlide}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all duration-300"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Carousel */}
            <div className="relative h-96 lg:h-full max-h-[500px] lg:max-h-[600px]">
              <Swiper
                modules={[Pagination, Autoplay, EffectCoverflow]}
                effect="coverflow"
                coverflowEffect={{
                  rotate: 15,
                  stretch: 0,
                  depth: 100,
                  modifier: 2,
                  slideShadows: false,
                }}
                slidesPerView="auto"
                centeredSlides={true}
                loop={true}
                spaceBetween={20}
                autoplay={{
                  delay: autoplayDelay,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{
                  clickable: true,
                  bulletClass: "swiper-pagination-bullet !bg-white/60 !w-2 !h-2",
                  bulletActiveClass: "swiper-pagination-bullet-active !bg-white !w-6",
                }}
                onSwiper={setSwiperInstance}
                onSlideChange={handleSlideChange}
                className="h-full !pb-12"
                lazyPreloadPrevNext={2} // Preload adjacent slides
                speed={800} // Smoother transition speed
                breakpoints={{
                  320: {
                    slidesPerView: 1.2,
                    spaceBetween: 15,
                  },
                  480: {
                    slidesPerView: 1.5,
                    spaceBetween: 20,
                  },
                  640: {
                    slidesPerView: 1.8,
                    spaceBetween: 25,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                  },
                  1024: {
                    slidesPerView: 2.2,
                    spaceBetween: 35,
                  },
                  1280: {
                    slidesPerView: 2.5,
                    spaceBetween: 40,
                  },
                }}
              >
                {SlideContent}
              </Swiper>
            </div>
          </div>
        </div> 
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce hidden sm:block">
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}