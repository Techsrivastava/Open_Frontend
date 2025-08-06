"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import Price from "../../Price";

const TravelListingPage = ({ initialPackages = [], categoryName }) => {
  const [activeTab, setActiveTab] = useState("Uttarakhand")
  const [selectedMonth, setSelectedMonth] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [selectedSeason, setSelectedSeason] = useState("All")
  const [visibleCount, setVisibleCount] = useState(6)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [packages, setPackages] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const packagesPerPage = 6

  useEffect(() => {
    // Use the initialPackages prop if provided
    if (initialPackages && initialPackages.length > 0) {
      setPackages(initialPackages)
    }
  }, [initialPackages])

  const filteredPackages = packages.filter((pkg) => {
    // CATEGORY FILTER: Only show packages matching the current category if provided
    const categoryMatch =
      !categoryName ||
      (pkg?.category?.name && pkg.category.name.toLowerCase() === categoryName.toLowerCase())

    // Region/location/state filter as before
    const regionMatch =
      (pkg?.location && pkg.location.toLowerCase() === activeTab.toLowerCase()) ||
      (pkg?.region && pkg.region.toLowerCase() === activeTab.toLowerCase()) ||
      (pkg?.state && pkg.state.toLowerCase() === activeTab.toLowerCase())

    const monthMatch =
      selectedMonth === "All" ||
      (pkg?.batchDates &&
        pkg.batchDates.some((date) => {
          const month = new Date(date.startDate).toLocaleString("default", { month: "short" })
          return month === selectedMonth
        }))
    const difficultyMatch =
      selectedDifficulty === "All" ||
      (pkg?.trekInfo &&
        pkg.trekInfo.find(
          (info) =>
            (info.title === "Grade" || info.title === "Difficulty") &&
            info.value?.toLowerCase().includes(selectedDifficulty.toLowerCase()),
        ))
    const seasonMatch =
      selectedSeason === "All" ||
      (pkg?.trekInfo &&
        pkg.trekInfo.find(
          (info) =>
            (info.title === "Best Season" || info.title === "Season") &&
            info.value?.toLowerCase().includes(selectedSeason.toLowerCase()),
        ))

    // Add categoryMatch to the return
    return categoryMatch && regionMatch && monthMatch && difficultyMatch && seasonMatch
  })

  // Calculate pagination
  const indexOfLastPackage = currentPage * packagesPerPage
  const indexOfFirstPackage = indexOfLastPackage - packagesPerPage
  const currentPackages = filteredPackages.slice(indexOfFirstPackage, indexOfLastPackage)
  const totalPages = Math.ceil(filteredPackages.length / packagesPerPage)

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber)
    // Scroll to top of the package list
    window.scrollTo({
      top: document.querySelector(".package-grid").offsetTop - 100,
      behavior: "smooth",
    })
  }

  const filters = [
    {
      id: "difficulty",
      label: "Trek By Difficulty",
      options: ["All", "Easy", "Moderate", "Difficult"],
      value: selectedDifficulty,
      onChange: setSelectedDifficulty,
    },
    {
      id: "season",
      label: "Trek By Season",
      options: ["All", "Summer", "Winter", "Monsoon"],
      value: selectedSeason,
      onChange: setSelectedSeason,
    },
  ]

  const months = ["All", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filter Section */}
        <div className="w-full lg:w-1/4 space-y-6">
          {/* Region Tabs */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Region</h3>
            <div className="flex flex-col gap-2">
              {["Uttarakhand", "Himachal"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-md text-sm transition-all ${
                    activeTab === tab ? "bg-[#0E2D33] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Month Filter */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Month</h3>
            <div className="grid grid-cols-3 gap-2">
              {months.map((month) => (
                <button
                  key={month}
                  onClick={() => setSelectedMonth(month)}
                  className={`px-2 py-1 rounded-md text-sm transition-all ${
                    selectedMonth === month ? "bg-[#0E2D33] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {month}
                </button>
              ))}
            </div>
          </div>

          {/* Other Filters */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Filters</h3>
            <div className="space-y-4">
              {filters.map((filter) => (
                <div key={filter.id} className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">{filter.label}</label>
                  <select
                    value={filter.value}
                    onChange={(e) => filter.onChange(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
                  >
                    {filter.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-3/4">
          {filteredPackages.length === 0 ? (
            <div className="text-center py-8">
              <h3 className="text-xl font-semibold text-gray-800">No packages found</h3>
              <p className="text-gray-600 mt-2">Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 package-grid">
                {currentPackages.map((pkg) => (
                  <div
                    key={pkg.slug}
                    className="group bg-white rounded-lg overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] transition-all duration-300 ease-in-out"
                  >
                    <Link to={`/packages/${pkg.slug}`} className="block">
                      {/* Image Container */}
                      <div className="relative h-[200px] overflow-hidden">
                        <img
                          src={pkg.images.cardImage || pkg.images.gallery[0]}
                          alt={pkg.name}
                          className="w-full h-full object-cover"
                        />
                        {pkg.isFeatured && (
                          <div className="absolute top-4 right-4">
                            <span className="bg-[#0E2D33] text-white px-3 py-1 text-sm font-medium rounded">
                              Featured
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        {/* Category Badge */}
                        <div className="mb-2">
                          <span className="text-sm font-medium text-[#0E2D33]">{pkg.category.name}</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{pkg.name}</h3>

                        {/* Duration */}
                        <div className="text-gray-600 text-sm mb-4">{pkg.duration}</div>

                        {/* Price and Button */}
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500 line-through">₹{pkg.originalPrice}</span>
                            <span className="text-xl font-bold text-[#0E2D33]">₹{pkg.offerPrice}</span>
                          </div>
                          <div className="px-4 py-2 bg-[#0E2D33] text-white rounded hover:bg-[#FF7F50] transition-colors duration-300">
                            View Details
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-8">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => paginate(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className={`px-3 py-1 rounded-md ${
                        currentPage === 1
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      &laquo;
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => paginate(i + 1)}
                        className={`px-3 py-1 rounded-md ${
                          currentPage === i + 1
                            ? "bg-[#0E2D33] text-white"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className={`px-3 py-1 rounded-md ${
                        currentPage === totalPages
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      &raquo;
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default TravelListingPage

