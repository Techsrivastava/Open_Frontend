"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

const Slider = () => {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef(null)

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://openbacken-production.up.railway.app/api/packages")
        const data = await response.json()

        if (data.success && data.data) {
          // Filter packages for Char Dham category
          const charDhamPackages = data.data.filter((pkg) => pkg.category.name.toLowerCase() === "char dham")
          setPackages(charDhamPackages)
        } else {
          setError("Failed to fetch packages")
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPackages()
  }, [])

  const scrollToCard = (index) => {
    if (sliderRef.current && packages.length > 0) {
      // Ensure index is within bounds
      const newIndex = Math.max(0, Math.min(index, packages.length - 1))
      setCurrentIndex(newIndex)

      // Calculate scroll position
      const cardWidth = sliderRef.current.offsetWidth
      const scrollPosition = newIndex * (cardWidth / getVisibleCards())

      sliderRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      })
    }
  }

  const getVisibleCards = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) return 3
      if (window.innerWidth >= 768) return 2
      return 1
    }
    return 1
  }

  const nextSlide = () => {
    scrollToCard(currentIndex + 1)
  }

  const prevSlide = () => {
    scrollToCard(currentIndex - 1)
  }

  if (loading) {
    return (
      <div className="w-full max-w-5xl mx-auto text-center mt-8 px-4">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0E2D33]"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full max-w-5xl mx-auto text-center mt-8 px-4">
        <div className="text-red-500">{error}</div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-5xl mx-auto text-center mt-8 px-4">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">Chardham Yatra Packages</h2>
      <p className="text-gray-600 mb-6">Get the best deals on Char Dham Yatra Packages with our customized tours.</p>

      <div className="relative w-full space-between">
        {/* Navigation Buttons */}
        {packages.length > getVisibleCards() && (
          <>
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#0E2D33]/80 hover:bg-[#0E2D33] p-2 rounded-full shadow-md transition-all ${
                currentIndex === 0 ? "opacity-50 cursor-not-allowed" : "opacity-100"
              }`}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex >= packages.length - getVisibleCards()}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#0E2D33]/80 hover:bg-[#0E2D33] p-2 rounded-full shadow-md transition-all ${
                currentIndex >= packages.length - getVisibleCards() ? "opacity-50 cursor-not-allowed" : "opacity-100"
              }`}
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </>
        )}

        {/* Slider Container */}
        <div
          ref={sliderRef}
          className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 pb-4 px-2 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {packages.map((pkg, index) => (
            <div
              key={pkg._id}
              className={`snap-start min-w-[100%] sm:min-w-[calc(50%-16px)] md:min-w-[calc(33.333%-16px)] p-2 transition-all duration-500 transform bg-white rounded-lg shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] ${
                index === currentIndex ? "scale-[1.02]" : "scale-100"
              }`}
            >
              <Link to={`/packages/${pkg.slug}`} className="block h-full">
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={pkg.images.cardImage || pkg.images.gallery[0]}
                    alt={pkg.name}
                    className="w-full h-56 object-cover rounded-t-lg transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-2 right-2 bg-[#0E2D33] text-white text-xs px-2 py-1 rounded-full">
                    {pkg.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="mt-2 font-semibold text-lg line-clamp-1">{pkg.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{pkg.location}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex flex-col items-start">
                      <span className="text-sm text-gray-500 line-through">₹{pkg.originalPrice}</span>
                      <span className="md:text-lg font-bold text-[#0E2D33]">₹{pkg.offerPrice}</span>
                    </div>
                    <button className="px-2 py-1 md:px-4 md:py-2 bg-[#0E2D33] text-white rounded hover:bg-[#FF8744] transition-colors duration-300">
                      View Details
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        {packages.length > getVisibleCards() && (
          <div className="flex justify-center mt-4 gap-2">
            {Array.from({ length: Math.ceil(packages.length / getVisibleCards()) }).map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index * getVisibleCards())}
                className={`h-2 rounded-full transition-all ${
                  index === Math.floor(currentIndex / getVisibleCards()) ? "w-6 bg-[#0E2D33]" : "w-2 bg-gray-300"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 flex flex-col md:flex-row items-center max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Left Side - Image */}
        <div className="w-full md:w-1/2">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRyyQ4xNUFU75ulscfBXMFoQ9RtrabuSkrpA&s"
            alt="Chardham Temples"
            className="w-full h-80 object-cover"
          />
        </div>

        {/* Right Side - Content */}
        <div className="w-full md:w-1/2 p-6 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">History of Chardham Temples</h2>
          <p className="text-gray-700 text-md sm:text-lg">
            The 4 Dham Temples in Uttarakhand include the temples of Yamunotri, Gangotri, Kedarnath, and Badrinath,
            located among the high hills of the Himalayas. The words "Char Dham" refer to the "4 abodes of the gods."
          </p>
          <p className="text-gray-700 text-md sm:text-lg mt-4">
            The first among the Chardham temples, the Yamunotri Temple, is believed to have been constructed by the
            Tehri King, Naresh Sudarshan Shah, in 1839.
          </p>
          <Link to="/packages">
            <button className="mt-6 px-6 py-2 bg-[#0E2D33] text-white rounded-md hover:bg-[#FF7F50] transition-colors duration-300">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Slider

