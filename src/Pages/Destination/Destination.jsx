"use client"

import { useState, useEffect } from "react"
import { FiArrowRight } from "react-icons/fi"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Helmet } from "react-helmet-async"

const Destination = () => {
  const [destinations, setDestinations] = useState([])
  const [filteredDestinations, setFilteredDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState("All")
  const navigate = useNavigate()

  // Define filter categories
  const filterCategories = ["All", "Uttarakhand", "Himachal Pradesh"]

  useEffect(() => {
    fetchDestinations()
  }, [])

  // Apply filter whenever destinations or activeFilter changes
  useEffect(() => {
    filterDestinations(activeFilter)
  }, [destinations, activeFilter])

  const fetchDestinations = async () => {
    try {
      setLoading(true)
      const response = await fetch("https://openbacken-production.up.railway.app/api/packages")
      const data = await response.json()

      if (data.success) {
        // Group packages by location (case-insensitive) and store all packages
        const locationCounts = data.data.reduce((acc, current) => {
          const normalizedLocation = current.location
            ?.trim()
            .toLowerCase()
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")

          if (!normalizedLocation) return acc

          if (acc[normalizedLocation]) {
            acc[normalizedLocation].count++
            acc[normalizedLocation].packages.push(current)
            // Update representative package if this one has a better image
            if (!acc[normalizedLocation].representativePackage.images?.cardImage && current.images?.cardImage) {
              acc[normalizedLocation].representativePackage = current
            }
          } else {
            acc[normalizedLocation] = {
              count: 1,
              packages: [current],
              representativePackage: current,
            }
          }
          return acc
        }, {})

        // Convert to array format with normalized location names and all packages
        const locationData = Object.entries(locationCounts).map(([location, data]) => ({
          count: data.count,
          packages: data.packages,
          ...data.representativePackage,
          location: location, // Use the normalized location name
          state: data.representativePackage.state || determineState(location) // Add state information
        }))

        setDestinations(locationData)
      } else {
        throw new Error(data.message || "Failed to fetch destinations")
      }
    } catch (error) {
      console.error("Error fetching destinations:", error)
      toast.error("Failed to load destinations. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  // Helper function to determine state based on location name
  // This is a simple implementation - you might need to enhance this based on your data
  const determineState = (location) => {
    const locationLower = location.toLowerCase()
    if (
      locationLower.includes("uttarakhand") ||
      locationLower.includes("rishikesh") ||
      locationLower.includes("haridwar") ||
      locationLower.includes("mussoorie") ||
      locationLower.includes("nainital") ||
      locationLower.includes("dehradun")
    ) {
      return "Uttarakhand"
    } else if (
      locationLower.includes("himachal") ||
      locationLower.includes("manali") ||
      locationLower.includes("shimla") ||
      locationLower.includes("dharamshala") ||
      locationLower.includes("dalhousie")
    ) {
      return "Himachal Pradesh"
    }
    return "Other"
  }

  const filterDestinations = (filter) => {
    if (filter === "All") {
      setFilteredDestinations(destinations)
    } else {
      const filtered = destinations.filter(
        (destination) => destination.state === filter || destination.location.includes(filter),
      )
      setFilteredDestinations(filtered)
    }
  }

  const handleFilterClick = (filter) => {
    setActiveFilter(filter)
  }

  const handleExploreClick = (destination) => {
    const formattedLocation = destination.location
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-');
    
    console.log('Navigating to:', `/destination/${formattedLocation}`);
    console.log('Destination data:', destination);
    
    // Ensure all required data is passed
    navigate(`/destination/${formattedLocation}`, {
      state: { 
        packages: destination.packages || [],
        location: destination.location,
        images: destination.images || {},
        cardImage: destination.images?.cardImage || destination.images?.[0]
      }
    });
  }

  return (
    <div className="min-h-screen bg-gray-50">
       <Helmet>
        <title>Explore Indian Adventures - Popular Destinations | Trippy</title>
        <meta
          name="description"
          content="Discover breathtaking destinations across India including Uttarakhand and Himachal Pradesh. Explore curated travel packages for unforgettable adventures."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://trippyindia.com/destination" />
      </Helmet>
      {/* Hero Section with Pattern */}
      <div className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3)",
          }}
        />

        {/* Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

        {/* Content Container */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Content */}
          <div className="h-full flex flex-col items-center justify-center text-center">
            {/* Decorative Elements */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-24 h-1 bg-[#0E2D33] mb-8"
            />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Discover the Beauty of <br />
              <span className="text-[#0E2D33]">Indian Adventures</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-12"
            >
              Explore breathtaking destinations and create unforgettable memories with our curated travel experiences
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
                className="px-8 py-4 bg-[#0E2D33] hover:bg-[#ff7a30] text-white text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
              >
                Explore Destinations
                <FiArrowRight className="text-xl" />
              </button>
             
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
                <motion.div
                  animate={{
                    y: [0, 12, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                  className="w-1.5 h-1.5 bg-white rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-[#0E2D33]/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* Destinations Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Destinations</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully curated collection of amazing destinations
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {filterCategories.map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterClick(filter)}
                className={`px-6 py-2 rounded-md px-3 py-4 text-md
                   font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-[#0E2D33] text-white  shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            // Loading Skeleton
            [...Array(3)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="rounded-2xl bg-gray-200 h-[400px]"></div>
              </div>
            ))
          ) : filteredDestinations.length > 0 ? (
            filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination.location}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${destination.images?.cardImage || ""})`,
                  }}
                >
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="relative h-[400px] p-6 flex flex-col justify-between">
                  {/* Package Count Badge */}
                  <div className="self-end flex gap-2">
                    {destination.state && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/50 text-white font-medium text-xs">
                        {destination.state}
                      </span>
                    )}
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#0E2D33] text-white font-semibold text-sm">
                      {destination.count} {destination.count === 1 ? "Package" : "Packages"}
                    </span>
                  </div>

                  {/* Destination Info */}
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-3">{destination.location}</h3>
                    <p className="text-gray-200 mb-6">
                      Explore {destination.count} amazing {destination.count === 1 ? "package" : "packages"}
                    </p>
                    <button
                      onClick={() => handleExploreClick(destination)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#0E2D33] hover:bg-[#ff7a30] text-white font-semibold rounded-lg transition-colors duration-300"
                    >
                      View Packages
                      <FiArrowRight className="text-lg" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-xl text-gray-600">No destinations found for this filter</p>
              <button
                onClick={() => setActiveFilter("All")}
                className="mt-4 px-6 py-2 bg-[#0E2D33] text-white font-medium rounded-lg hover:bg-[#ff7a30] transition-colors duration-300"
              >
                View All Destinations
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Destination

