"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Link } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCalendarDays, faClock, faMapMarkerAlt, faStar } from "@fortawesome/free-solid-svg-icons"
import axios from "axios"
import Price from "../../Price";

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"

/**
 * @typedef {Object} TrekInfo
 * @property {string} title - The title of the trek info
 * @property {string} value - The value of the trek info
 */

/**
 * @typedef {Object} PackageImage
 * @property {string} cardImage - The card image URL
 * @property {string[]} gallery - Array of gallery image URLs
 */

/**
 * @typedef {Object} Package
 * @property {string} _id - The package ID
 * @property {string} name - The package name
 * @property {string} slug - The package slug for URL
 * @property {string} location - The package location
 * @property {PackageImage} images - The package images
 * @property {number} originalPrice - The original price
 * @property {number} offerPrice - The offer price
 * @property {string} duration - The package duration
 * @property {TrekInfo[]} trekInfo - Array of trek information
 */

const CharDhamCards = () => {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const [packages, setPackages] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // Generate placeholder data for immediate rendering
  const placeholderPackages = Array(8)
    .fill(null)
    .map((_, index) => ({
      _id: `placeholder-${index}`,
      name: "Char Dham Package",
      slug: "char-dham-package",
      location: "Uttarakhand",
      images: {
        cardImage: "https://via.placeholder.com/400x300?text=Char+Dham",
        gallery: ["https://via.placeholder.com/400x300?text=Char+Dham"],
      },
      originalPrice: 25000,
      offerPrice: 19999,
      duration: "10 days / 9 nights",
      trekInfo: [
        { title: "Grade", value: "Easy" },
        { title: "Best Season", value: "Year-round" },
        { title: "Maximum Altitude", value: "3500m" },
      ],
    }))

  /**
   * Function to clean and format price data
   * @param {string|number} price - The price to clean
   * @returns {number} - The cleaned price as a number
   */
  const cleanPrice = (price) => {
    if (typeof price === "string") {
      return Number(price.replace(/,/g, "")) || 0
    }
    return Number(price) || 0
  }

  /**
   * Function to format price for display
   * @param {number|string} price - The price to format
   * @returns {string} - The formatted price string
   */
  const formatPrice = (price) => {
    const cleanedPrice = cleanPrice(price)
    return cleanedPrice.toLocaleString("en-IN")
  }

  const fetchPackages = useCallback(async () => {
    const cacheKey = "char_dham_packages"
    const cacheTimeKey = "char_dham_packages_time"
    const cacheDuration = 5 * 60 * 1000 // 5 minutes

    setIsLoading(true)

    // Try to get data from cache first
    try {
      const cachedData = localStorage.getItem(cacheKey)
      const cachedTime = localStorage.getItem(cacheTimeKey)

      if (cachedData && cachedTime && Date.now() - Number.parseInt(cachedTime) < cacheDuration) {
        const parsedData = JSON.parse(cachedData)
        if (Array.isArray(parsedData) && parsedData.length > 0) {
          setPackages(parsedData)
          setIsLoading(false)
          return // Exit early if we have valid cached data
        }
      }
    } catch (err) {
      console.error("Error parsing cached data:", err)
      // Continue with fetch if cache fails
    }

    try {
      // First, get the Char Dham category ID
      const categoryResponse = await axios.get("https://openbacken-production.up.railway.app/api/categories")
      const charDhamCategory = categoryResponse.data.data.find((cat) => cat.name.toLowerCase() === "char dham")

      if (!charDhamCategory) {
        throw new Error("Char Dham category not found")
      }

      // Then fetch packages with the category ID
      const response = await axios.get("https://openbacken-production.up.railway.app/api/packages", {
        params: {
          category: charDhamCategory._id,
          _t: Date.now(), // Add timestamp to prevent caching
        },
      })

      if (response.data && response.data.success && Array.isArray(response.data.data)) {
        // Process packages
        const validPackages = response.data.data.map((pkg) => ({
          ...pkg,
          originalPrice: cleanPrice(pkg.originalPrice),
          offerPrice: cleanPrice(pkg.offerPrice),
          advancePayment: cleanPrice(pkg.advancePayment),
        }))

        // Only update state if we got valid packages
        if (validPackages.length > 0) {
          localStorage.setItem(cacheKey, JSON.stringify(validPackages))
          localStorage.setItem(cacheTimeKey, Date.now().toString())
          setPackages(validPackages)
        } else {
          // If no valid packages, show placeholders as fallback
          setPackages(placeholderPackages)
        }
      } else {
        throw new Error("Invalid response format")
      }
    } catch (err) {
      console.error("Error fetching packages:", err)
      setError("Failed to fetch packages. Please try again later.")
      // Show placeholders only if fetch fails
      setPackages(placeholderPackages)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    // Immediately fetch real data without showing placeholders first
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

  return (
    <div id="gallery" className="w-full flex flex-col items-start   px-4 sm:px-5 lg:px-24 relative">
      {isLoading && (
        <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
          <div
            className="h-full bg-[#0E2D33] animate-[loading_1.5s_ease-in-out_infinite]"
            style={{ width: "30%" }}
          ></div>
        </div>
      )}
      <div className="w-full px-2 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div>
            <p className="text-md px-1 text-gray-500 tracking-widest">CATEGORY</p>
            <h2 className="text-[1.6rem] md:text-[2rem] font-bold text-black inline-block">Char Dham Yatra Packages</h2>
          </div>
          <div className="pt-7 px-3">
            <Link to="/packages">
              <button className="px-3 py-1 text-sm bg-[#0E2D33] hidden md:block font-medium rounded-md shadow-lg hover:bg-[#e55600] text-white transition-all duration-300">
                View All
              </button>
            </Link>
          </div>
        </div>

        <div className="flex space-x-2 md:space-x-3 pt-8">
          <button
            ref={prevRef}
            className="md:w-8 md:h-8 w-6 h-6 md:text-2xl pb-1 font-bold bg-[#0E2D33] rounded-full flex items-center justify-center shadow-lg hover:bg-[#e55600] text-white transition-all duration-300 z-10"
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            ref={nextRef}
            className="md:w-8 md:h-8 w-6 h-6 md:text-2xl pb-1 font-bold bg-[#0E2D33] rounded-full flex items-center justify-center shadow-lg hover:bg-[#e55600] text-white transition-all duration-300 z-10"
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto">
        <Swiper
          modules={[Navigation]}
          spaceBetween={15}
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
            320: { slidesPerView: 1.2, spaceBetween: 15 },
            480: { slidesPerView: 1.8, spaceBetween: 15 },
            640: { slidesPerView: 2.2, spaceBetween: 20 },
            768: { slidesPerView: 2.5, spaceBetween: 20 },
            1024: { slidesPerView: 3.2, spaceBetween: 20 },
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
                <Link to={`/packages/${pkg.slug}`}>
                  <div
                    className="relative h-[300px] md:h-[350px] rounded-lg overflow-hidden shadow-lg"
                    style={{
                      backgroundImage: `url(${pkg.images?.cardImage || pkg.images?.gallery?.[0] || "https://via.placeholder.com/400x300"})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="absolute inset-0 bg-black/50"></div>
                    <div className="absolute top-3 left-0 bg-[#0E2D33]/90 text-white px-4 py-1 text-[10px] md:text-sm shadow-md rounded-r-lg">
                      {pkg.location}
                    </div>
                    <div className="absolute top-3 right-0 bg-[#0E2D33]/90 text-white px-4 py-1 text-[10px] md:text-sm shadow-md rounded-l-lg">
                      {pkg.trekInfo?.find((info) => info?.title === "Grade")?.value || "Easy"}
                    </div>
                    <div className="absolute bottom-0 w-full p-3 md:p-4 text-white rounded-b-lg bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="text-base md:text-lg font-semibold">{pkg.name}</h3>
                      <p className="text-sm md:text-sm text-gray-300 flex items-center gap-2">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="text-red-400" />
                        {pkg.location}
                      </p>
                      <hr className="my-1 md:my-2 border-gray-600" />
                      <div className="flex justify-between items-center mt-2 text-xs md:text-sm">
                        <span className="flex items-center gap-1">
                          <FontAwesomeIcon icon={faCalendarDays} className="text-green-400" />
                          {pkg.trekInfo?.find((info) => info?.title === "Best Season")?.value || "Year-round"}
                        </span>
                      </div>
                      <div className="mt-3 flex justify-between items-center font-medium">
                        <div className="flex flex-col">
                          <Price amountINR={pkg.offerPrice} />
                          {showDiscount && (
                            <span className="text-gray-300 line-through text-sm">
                              <Price amountINR={pkg.originalPrice} />
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="flex text-[13px] md:text-md items-center gap-1">
                            <FontAwesomeIcon icon={faClock} className="text-blue-400" />
                            {(() => {
                              if (pkg.duration && typeof pkg.duration === "string" && pkg.duration.trim() !== "") {
                                const match = pkg.duration.match(/(\d+)\s*days?\s*\/\s*(\d+)\s*nights?/i)
                                if (match) {
                                  return `${match[1]} DAYS / ${match[2]} NIGHT`
                                }
                                return pkg.duration
                              }
                              return "N/A"
                            })()}
                          </span>
                          <div className="flex items-center gap-1 mt-1 text-[13px] md:text-sm">
                            <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
                            {pkg.trekInfo?.find((info) => info?.title === "Maximum Altitude")?.value || "N/A"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </div>
  )
}

export default CharDhamCards
