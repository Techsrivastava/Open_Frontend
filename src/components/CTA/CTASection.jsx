"use client"

import { Link, useNavigate } from "react-router-dom"
import { FiArrowRight, FiSearch, FiMapPin, FiUsers, FiAward } from "react-icons/fi"
import { useState, useEffect } from "react"

const CTASection = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleSearch = async (e) => {
    const query = e.target.value
    setSearchQuery(query)

    if (query.length > 2) {
      setIsLoading(true)
      try {
        const response = await fetch("https://openbacken-production.up.railway.app/api/packages")
        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`)
        }
        const result = await response.json()
        if (!result.success || !Array.isArray(result.data)) {
          console.error("Unexpected API response:", result)
          setSearchResults([])
          return
        }

        // Filter packages based on search query
        const filteredResults = result.data
          .filter((pkg) => {
            const categoryName = pkg.category && typeof pkg.category === "object" ? pkg.category.name : pkg.category
            return (
              (typeof pkg.name === "string" && pkg.name.toLowerCase().includes(query.toLowerCase())) ||
              (typeof pkg.location === "string" && pkg.location.toLowerCase().includes(query.toLowerCase())) ||
              (typeof categoryName === "string" && categoryName.toLowerCase().includes(query.toLowerCase()))
            )
          })
          .slice(0, 5) // Limit to 5 results

        setSearchResults(filteredResults)
      } catch (error) {
        console.error("Error fetching search results:", error)
        setSearchResults([])
      } finally {
        setIsLoading(false)
      }
    } else {
      setSearchResults([])
    }
  }

  const handleResultClick = (result) => {
    setSearchQuery("")
    setSearchResults([])
    setShowResults(false)
    // Create slug from package name
    const slug = result.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
    navigate(`/packages/${slug}`, { state: { packageId: result._id } })
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".search-container")) {
        setShowResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <section className="relative py-16 md:py-10 mb-10 overflow-hidden">
      

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border border-Black/20 rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 border border-Black/20 rounded-full"></div>
      <div className="absolute top-1/2 left-5 w-2 h-2 bg-Black/30 rounded-full"></div>
      <div className="absolute top-1/4 right-20 w-3 h-3 bg-Black/20 rounded-full"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center">
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-Black/10 backdrop-blur-sm border border-Black/20 rounded-full text-Black/90 text-sm font-medium mb-4">
              <FiMapPin className="w-4 h-4" />
              Start Your Journey
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-Black mb-4 leading-tight">
              Ready to Explore
              <span className="block bg-gradient-to-r from-yellow-500 to-orange-800 bg-clip-text text-transparent">
                Incredible India?
              </span>
            </h2>

            <p className="text-lg text-Black/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of travelers who have experienced the magic of India with Trippy. Discover hidden gems,
              cultural treasures, and unforgettable adventures.
            </p>
          </div>

          {/* Enhanced Search */}
          <div className="max-w-lg mx-auto mb-8 search-container">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-Black/20 to-Black/10 rounded-2xl blur-sm group-hover:blur-none transition-all duration-300"></div>
              <div className="relative bg-Black/10 backdrop-blur-md border border-Black/20 rounded-2xl p-1">
                <div className="relative">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-Black/70 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search destinations, packages, or experiences..."
                    value={searchQuery}
                    onChange={handleSearch}
                    onFocus={() => setShowResults(true)}
                    className="w-full pl-12 pr-4 py-4 bg-transparent text-Black placeholder-Black/60 focus:outline-none text-base"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced Search Results */}
            {showResults && (searchResults.length > 0 || isLoading) && (
              <div className="absolute left-0 right-0 mt-2 bg-Black/95 backdrop-blur-md rounded-2xl shadow-2xl border border-Black/20 max-h-80 overflow-y-auto z-50">
                {isLoading ? (
                  <div className="p-6 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0E2D33] mx-auto"></div>
                    <p className="text-gray-600 mt-2 text-sm">Searching...</p>
                  </div>
                ) : (
                  <div className="p-2">
                    {searchResults.map((result, index) => (
                      <div
                        key={result._id}
                        onClick={() => handleResultClick(result)}
                        className="p-4 hover:bg-orange-50 cursor-pointer rounded-xl transition-all duration-200 group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0">
                            <img
                              src={
                                result.images?.cardImage ||
                                (result.images?.length > 0 ? result.images[0] : "https://via.placeholder.com/60")
                              }
                              alt={result.name}
                              className="w-14 h-14 object-cover rounded-xl shadow-sm group-hover:shadow-md transition-shadow"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 truncate text-base group-hover:text-[#0E2D33] transition-colors">
                              {result.name}
                            </p>
                            <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                              <FiMapPin className="w-3 h-3" />
                              {result.location} • {result.category?.name}
                            </p>
                          </div>
                          <FiArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0E2D33] transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Enhanced Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/packages"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-Black text-[#0E2D33] font-semibold rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span className="relative z-10">Explore Packages</span>
              <FiArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-center px-8 py-4 border-2 border-Black/30 text-Black font-semibold rounded-2xl hover:bg-Black/10 backdrop-blur-sm transition-all duration-300 hover:border-Black/50"
            >
              <span>Contact Us</span>
              <div className="ml-2 w-5 h-5 rounded-full border border-current flex items-center justify-center group-hover:rotate-45 transition-transform">
                <FiArrowRight className="w-3 h-3" />
              </div>
            </Link>
          </div>

         
        </div>
      </div>
    </section>
  )
}

export default CTASection
