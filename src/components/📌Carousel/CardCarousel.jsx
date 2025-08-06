"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import { useEffect, useRef, useState, useCallback } from "react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronLeft, faChevronRight, faMapMarkerAlt, faClock } from "@fortawesome/free-solid-svg-icons"
import { Link } from "react-router-dom"
import axios from "axios"
import Price from "../../Price";

const CardCarousel = () => {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const [packages, setPackages] = useState([])
  const [error, setError] = useState(null)

  // Generate placeholder packages for immediate rendering
  const placeholderPackages = Array(6)
    .fill()
    .map((_, index) => ({
      _id: `placeholder-${index}`,
      name: "Trending Package",
      slug: "trending-package",
      location: "Popular Destination",
      duration: "5 days / 4 nights",
      description: "Experience the beauty of nature with our specially curated package.",
      images: {
        cardImage: "https://via.placeholder.com/400x300",
        gallery: ["https://via.placeholder.com/400x300"],
      },
      originalPrice: 25000,
      offerPrice: 19999,
    }))

  // Function to clean and format price data
  const cleanPrice = (price) => {
    if (typeof price === "string") {
      return Number(price.replace(/,/g, "")) || 0
    }
    return Number(price) || 0
  }

  // Function to format price for display
  const formatPrice = (price) => {
    const cleanedPrice = cleanPrice(price)
    return cleanedPrice.toLocaleString("en-IN")
  }

  // Function to format duration
  const formatDuration = (duration) => {
    if (!duration) return "Duration on request"
    
    if (typeof duration === "string" && duration.trim() !== "") {
      const match = duration.match(/(\d+)\s*days?\s*\/\s*(\d+)\s*nights?/i)
      if (match) {
        return `${match[1]} Days / ${match[2]} Nights`
      }
      return duration
    }
    return "Duration on request"
  }

  const fetchPackages = useCallback(async () => {
    const cacheKey = "trending_packages"
    const cacheTimeKey = "trending_packages_time"
    const cacheDuration = 5 * 60 * 1000 // 5 minutes

    // Try to get data from cache first
    try {
      const cachedData = localStorage.getItem(cacheKey)
      const cachedTime = localStorage.getItem(cacheTimeKey)

      if (cachedData && cachedTime && Date.now() - cachedTime < cacheDuration) {
        const parsedData = JSON.parse(cachedData)
        if (Array.isArray(parsedData) && parsedData.length > 0) {
          setPackages(parsedData)
          return // Exit early if we have valid cached data
        }
      }
    } catch (err) {
      console.error("Error parsing cached data:", err)
      // Continue with fetch if cache fails
    }

    try {
      const response = await axios.get("https://openbacken-production.up.railway.app/api/packages", {
        params: {
          _t: Date.now(), // Add timestamp to prevent caching
        },
      })

      if (response.data && response.data.success && Array.isArray(response.data.data)) {
        // Clean and validate packages
        const validPackages = response.data.data
          .filter((pkg) => pkg && typeof pkg === "object" && pkg._id && pkg.name && pkg.slug && pkg.images)
          .map((pkg) => ({
            ...pkg,
            originalPrice: cleanPrice(pkg.originalPrice),
            offerPrice: cleanPrice(pkg.offerPrice),
            advancePayment: cleanPrice(pkg.advancePayment),
          }))
          .slice(0, 6) // Only take first 6 packages

        if (validPackages.length > 0) {
          localStorage.setItem(cacheKey, JSON.stringify(validPackages))
          localStorage.setItem(cacheTimeKey, Date.now().toString())
          setPackages(validPackages)
        }
      } else {
        throw new Error("Invalid response format")
      }
    } catch (err) {
      console.error("Error fetching packages:", err)
      setError(err.message || "Failed to load packages")
      // Don't clear packages state - keep showing placeholders
    }
  }, [])

  useEffect(() => {
    // Start with placeholder data
    setPackages(placeholderPackages)

    // Fetch real data in the background
    fetchPackages()

    // Set up periodic refresh in the background
    const refreshInterval = setInterval(
      () => {
        fetchPackages()
      },
      5 * 60 * 1000,
    ) // Refresh every 5 minutes

    return () => clearInterval(refreshInterval)
  }, [fetchPackages])

  // Preload images for smoother transitions
  useEffect(() => {
    if (packages.length > 0) {
      packages.forEach((pkg) => {
        if (pkg.images?.cardImage) {
          const img = new Image()
          img.src = pkg.images.cardImage
        }
      })
    }
  }, [packages])

  // If we have no packages at all (not even placeholders), render nothing
  if (!packages.length) {
    return null
  }

  return (
    <div className="w-full flex flex-col items-start py-7 mb-6 px-4 sm:px-5 lg:px-24 relative bg-gray-50">
      <div className="flex  items-center w-full mb-6">
        <div>
          <p className="text-md text-[#0E2D33] font-medium mb-1">EXPLORE PACKAGES</p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Trending Packages</h2>
        </div>
        <div className="pt-8 px-3">
                          <Link to="/packages">
                            <button className="px-3 py-1 text-sm bg-[#0E2D33] hidden md:block font-medium rounded-md shadow-lg hover:bg-[#e55600] text-white transition-all duration-300">
                              View All
                            </button>
                          </Link>
                        </div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto">
        {/* Navigation Buttons */}
        <button
          ref={prevRef}
          className="absolute z-10 top-1/2 -left-3 md:left-2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors border border-gray-200"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}
          aria-label="Previous slide"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-gray-600 text-base" />
        </button>
        <button
          ref={nextRef}
          className="absolute z-10 top-1/2 -right-3 md:right-2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors border border-gray-200"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}
          aria-label="Next slide"
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-gray-600 text-base" />
        </button>

        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current
            swiper.params.navigation.nextEl = nextRef.current
          }}
          breakpoints={{
            320: { slidesPerView: 1.1, spaceBetween: 15 },
            480: { slidesPerView: 1.5, spaceBetween: 15 },
            640: { slidesPerView: 2.1, spaceBetween: 20 },
            768: { slidesPerView: 2.5, spaceBetween: 20 },
            1024: { slidesPerView: 3.1, spaceBetween: 20 },
            1280: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="w-full py-4"
        >
          {packages.map((pkg) => {
            const showDiscount = pkg.originalPrice > pkg.offerPrice
            const discountPercentage = showDiscount
              ? Math.round(((pkg.originalPrice - pkg.offerPrice) / pkg.originalPrice) * 100)
              : 0

            return (
              <SwiperSlide key={pkg._id}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="relative h-48">
                    <img
                      src={pkg.images?.cardImage || pkg.images?.gallery?.[0] || "https://via.placeholder.com/400x300"}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = "https://via.placeholder.com/400x300"
                      }}
                    />
                    {showDiscount && (
                      <div className="absolute top-4 left-4 bg-[#0E2D33] text-white px-3 py-1 rounded-full text-sm font-bold">
                        {discountPercentage}% OFF
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-lg font-semibold mb-1 line-clamp-1">{pkg.name}</h3>
                    
                    <div className="flex items-center text-gray-600 text-sm mb-2">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-1 text-[#0E2D33]" />
                      <span className="line-clamp-1">{pkg.location || "Popular Destination"}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-600 text-sm mb-3">
                      <FontAwesomeIcon icon={faClock} className="mr-1 text-[#0E2D33]" />
                      <span>{formatDuration(pkg.duration)}</span>
                    </div>
                    
                    <div className="border-t border-gray-100 pt-3 mt-auto">
                      <div className="flex justify-between items-center">
                        <div className="flex flex-col">
                          <span className="text-xl font-bold text-[#0E2D33]">
                            {pkg.offerPrice <= 0 ? "Contact for Price" : <Price amountINR={pkg.offerPrice} />}
                          </span>
                          {showDiscount && (
                            <span className="text-sm text-gray-500 line-through">
                              <Price amountINR={pkg.originalPrice} />
                            </span>
                          )}
                        </div>
                        <Link
                          to={`/packages/${pkg.slug}`}
                          className="block px-3 py-1.5 bg-[#0E2D33] text-white text-sm rounded hover:bg-[#FF7722] transition-colors text-center font-medium whitespace-nowrap"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
      
      <div className="w-full flex justify-center mt-6 md:hidden">
        <Link 
          to="/packages" 
          className="px-4 py-2 bg-white border border-[#0E2D33] text-[#0E2D33] rounded-md hover:bg-[#0E2D33] hover:text-white transition-colors duration-300"
        >
          View All Packages
        </Link>
      </div>
    </div>
  )
}

export default CardCarousel

