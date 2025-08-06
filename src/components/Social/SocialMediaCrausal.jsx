"use client"

import { useState, useEffect, useRef } from "react"

// Simple Button component
const Button = ({ children, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none h-10 w-10 ${className}`}
    >
      {children}
    </button>
  )
}

// Simple Chevron icons
const ChevronLeft = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRight = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

const SocialMediaCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const carouselRef = useRef(null)

  const originalPosts = [
    "https://www.instagram.com/p/DKzFS4ezybH/embed",
    "https://www.instagram.com/p/DLeeRUtzPiI/embed",
    "https://www.instagram.com/p/DIpyTboTX1h/embed",
    "https://www.instagram.com/p/DIRj7bNTfmY/embed",
  ]

  // Create infinite loop by duplicating posts
  const instagramPosts = [...originalPosts, ...originalPosts, ...originalPosts]

  const nextSlide = () => {
    if (!isTransitioning) return
    setCurrentIndex((prevIndex) => prevIndex + 1)
  }

  const prevSlide = () => {
    if (!isTransitioning) return
    setCurrentIndex((prevIndex) => prevIndex - 1)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index + originalPosts.length) // Offset to middle set
  }

  // Handle infinite loop reset
  useEffect(() => {
    if (currentIndex >= instagramPosts.length - originalPosts.length) {
      // Reset to beginning after animation completes
      setTimeout(() => {
        setIsTransitioning(false)
        setCurrentIndex(originalPosts.length)
        setTimeout(() => setIsTransitioning(true), 50)
      }, 500)
    } else if (currentIndex < 0) {
      // Reset to end after animation completes
      setTimeout(() => {
        setIsTransitioning(false)
        setCurrentIndex(instagramPosts.length - originalPosts.length - 1)
        setTimeout(() => setIsTransitioning(true), 50)
      }, 500)
    }
  }, [currentIndex, instagramPosts.length, originalPosts.length])

  // Auto-play functionality
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        nextSlide()
      }, 3000) // Change slide every 3 seconds

      return () => clearInterval(interval)
    }
  }, [isHovered])

  // Start from middle set for seamless infinite scroll
  useEffect(() => {
    setCurrentIndex(originalPosts.length)
  }, [])

  return (
    <div
      className="w-full flex flex-col items-start py-7 mb-6 px-4 sm:px-5 lg:px-24 relative bg-white  "
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-center w-full mb-6">
        <div>
          <p className="text-md text-[#0E2D33] font-medium mb-1">SOCIAL MEDIA</p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Follow Us on Instagram</h2>
        </div>
       
      </div>

      {/* Desktop Carousel - Shows multiple posts */}
      <div className="hidden md:block relative w-full max-w-7xl mx-auto">
        <div className="flex gap-4 overflow-hidden">
          <div
            ref={carouselRef}
            className={`flex ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`}
            style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
          >
            {instagramPosts.map((post, index) => (
              <div key={index} className="flex-shrink-0 w-1/3 px-2">
                <iframe
                  src={post}
                  width="400"
                  height="480"
                  className="rounded-lg w-full border"
                  allowTransparency="true"
                  frameBorder="0"
                  scrolling="no"
                  allowFullScreen
                ></iframe>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <Button
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white border border-[#0E2D33] text-[#0E2D33] hover:text-[#0E2D33]"
          onClick={prevSlide}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white border border-[#0E2D33] text-[#0E2D33] hover:text-[#0E2D33]"
          onClick={nextSlide}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Mobile Carousel - Shows one post at a time */}
      <div className="md:hidden relative w-full max-w-sm mx-auto">
        <div className="overflow-hidden rounded-lg">
          <div
            className={`flex ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`}
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {instagramPosts.map((post, index) => (
              <div key={index} className="flex-shrink-0 w-full">
                <iframe
                  src={post}
                  width="400"
                  height="480"
                  className="rounded-lg w-full border"
                  allowTransparency="true"
                  frameBorder="0"
                  scrolling="no"
                  allowFullScreen
                ></iframe>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Navigation Arrows */}
        <Button
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white border border-[#0E2D33] text-[#0E2D33] hover:text-[#0E2D33]"
          onClick={prevSlide}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white border border-[#0E2D33] text-[#0E2D33] hover:text-[#0E2D33]"
          onClick={nextSlide}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

    

     
    </div>
  )
}

export default SocialMediaCarousel
