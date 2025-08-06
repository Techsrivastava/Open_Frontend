"use client"

import { useState } from "react"
import {
  X,
  Search,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Clock,
  Star,
  Mountain,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
} from "lucide-react"

const FilterPanel = ({ expeditions, onFilterChange, isOpen, onToggle }) => {
  const [filters, setFilters] = useState({
    search: "",
    priceRange: [0, 100000],
    duration: [],
    location: [],
    difficulty: [],
    rating: 0,
    maxParticipants: "",
    dateRange: { start: "", end: "" },
    features: [],
    sortBy: "featured",
  })

  const [expandedSections, setExpandedSections] = useState({
    search: true,
    price: true,
    duration: false,
    location: false,
    difficulty: false,
    features: false,
    sort: true,
  })

  // Extract unique values from expeditions for filter options
  const getFilterOptions = () => {
    const locations = [...new Set(expeditions.map((exp) => `${exp.city}, ${exp.state}`))].sort()
    const durations = [...new Set(expeditions.map((exp) => exp.duration))].filter(Boolean).sort()
    const difficulties = ["Easy", "Moderate", "Challenging", "Extreme"]
    const features = [
      "High Altitude",
      "Technical Climbing",
      "Ice Climbing",
      "Rock Climbing",
      "Glacier Travel",
      "Camping",
      "Photography",
      "Wildlife",
      "Cultural Experience",
      "Training Included",
    ]

    return { locations, durations, difficulties, features }
  }

  const { locations, durations, difficulties, features } = getFilterOptions()

  // Price range options
  const priceRanges = [
    { label: "Under ₹10,000", min: 0, max: 10000 },
    { label: "₹10,000 - ₹25,000", min: 10000, max: 25000 },
    { label: "₹25,000 - ₹50,000", min: 25000, max: 50000 },
    { label: "₹50,000 - ₹1,00,000", min: 50000, max: 100000 },
    { label: "Above ₹1,00,000", min: 100000, max: 500000 },
  ]

  // Sort options
  const sortOptions = [
    { value: "featured", label: "Featured First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "duration-short", label: "Duration: Short to Long" },
    { value: "duration-long", label: "Duration: Long to Short" },
    { value: "newest", label: "Newest First" },
    { value: "name", label: "Name A-Z" },
  ]

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handlePriceRangeSelect = (min, max) => {
    handleFilterChange("priceRange", [min, max])
  }

  const handleArrayFilterChange = (key, value, checked) => {
    const currentArray = filters[key]
    const newArray = checked ? [...currentArray, value] : currentArray.filter((item) => item !== value)
    handleFilterChange(key, newArray)
  }

  const clearAllFilters = () => {
    const clearedFilters = {
      search: "",
      priceRange: [0, 100000],
      duration: [],
      location: [],
      difficulty: [],
      rating: 0,
      maxParticipants: "",
      dateRange: { start: "", end: "" },
      features: [],
      sortBy: "featured",
    }
    setFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (filters.search) count++
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 100000) count++
    if (filters.duration.length > 0) count++
    if (filters.location.length > 0) count++
    if (filters.difficulty.length > 0) count++
    if (filters.rating > 0) count++
    if (filters.maxParticipants) count++
    if (filters.dateRange.start || filters.dateRange.end) count++
    if (filters.features.length > 0) count++
    return count
  }

  const FilterSection = ({ title, isExpanded, onToggle, children, icon: Icon }) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left font-semibold text-gray-900 hover:text-red-600 transition-colors"
      >
        <div className="flex items-center">
          <Icon className="w-4 h-4 mr-2" />
          {title}
        </div>
        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {isExpanded && <div className="mt-3">{children}</div>}
    </div>
  )

  if (!isOpen) return null

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <SlidersHorizontal className="w-5 h-5 mr-2 text-red-600" />
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          {getActiveFilterCount() > 0 && (
            <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {getActiveFilterCount()}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={clearAllFilters} className="text-sm text-gray-500 hover:text-red-600 transition-colors">
            Clear All
          </button>
          <button onClick={onToggle} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search & Sort Column */}
        <div>
          <FilterSection
            title="Search & Sort"
            isExpanded={expandedSections.search}
            onToggle={() => toggleSection("search")}
            icon={Search}
          >
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search expeditions..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange("search", e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </FilterSection>

          <FilterSection
            title="Price Range"
            isExpanded={expandedSections.price}
            onToggle={() => toggleSection("price")}
            icon={DollarSign}
          >
            <div className="space-y-3">
              {priceRanges.map((range, index) => (
                <label key={index} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="priceRange"
                    checked={filters.priceRange[0] === range.min && filters.priceRange[1] === range.max}
                    onChange={() => handlePriceRangeSelect(range.min, range.max)}
                    className="mr-3 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">{range.label}</span>
                </label>
              ))}
              <div className="pt-2 border-t">
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceRange[0]}
                    onChange={(e) => handleFilterChange("priceRange", [Number(e.target.value), filters.priceRange[1]])}
                    className="w-20 p-1 text-xs border border-gray-300 rounded"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceRange[1]}
                    onChange={(e) => handleFilterChange("priceRange", [filters.priceRange[0], Number(e.target.value)])}
                    className="w-20 p-1 text-xs border border-gray-300 rounded"
                  />
                </div>
              </div>
            </div>
          </FilterSection>
        </div>

        {/* Location & Duration Column */}
        <div>
          <FilterSection
            title="Location"
            isExpanded={expandedSections.location}
            onToggle={() => toggleSection("location")}
            icon={MapPin}
          >
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {locations.map((location) => (
                <label key={location} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.location.includes(location)}
                    onChange={(e) => handleArrayFilterChange("location", location, e.target.checked)}
                    className="mr-3 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">{location}</span>
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            title="Duration"
            isExpanded={expandedSections.duration}
            onToggle={() => toggleSection("duration")}
            icon={Clock}
          >
            <div className="space-y-2">
              {durations.map((duration) => (
                <label key={duration} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.duration.includes(duration)}
                    onChange={(e) => handleArrayFilterChange("duration", duration, e.target.checked)}
                    className="mr-3 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">{duration}</span>
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            title="Rating"
            isExpanded={expandedSections.rating}
            onToggle={() => toggleSection("rating")}
            icon={Star}
          >
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.rating === rating}
                    onChange={() => handleFilterChange("rating", rating)}
                    className="mr-3 text-red-600 focus:ring-red-500"
                  />
                  <div className="flex items-center">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <span className="ml-1 text-sm text-gray-700">& above</span>
                  </div>
                </label>
              ))}
            </div>
          </FilterSection>
        </div>

        {/* Features & Advanced Column */}
        <div>
          <FilterSection
            title="Features"
            isExpanded={expandedSections.features}
            onToggle={() => toggleSection("features")}
            icon={Mountain}
          >
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {features.map((feature) => (
                <label key={feature} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.features.includes(feature)}
                    onChange={(e) => handleArrayFilterChange("features", feature, e.target.checked)}
                    className="mr-3 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">{feature}</span>
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            title="Difficulty"
            isExpanded={expandedSections.difficulty}
            onToggle={() => toggleSection("difficulty")}
            icon={Mountain}
          >
            <div className="space-y-2">
              {difficulties.map((difficulty) => (
                <label key={difficulty} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.difficulty.includes(difficulty)}
                    onChange={(e) => handleArrayFilterChange("difficulty", difficulty, e.target.checked)}
                    className="mr-3 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">{difficulty}</span>
                </label>
              ))}
            </div>
          </FilterSection>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4 inline mr-1" />
                Max Participants
              </label>
              <input
                type="number"
                placeholder="e.g., 20"
                value={filters.maxParticipants}
                onChange={(e) => handleFilterChange("maxParticipants", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Date Range
              </label>
              <div className="space-y-2">
                <input
                  type="date"
                  value={filters.dateRange.start}
                  onChange={(e) => handleFilterChange("dateRange", { ...filters.dateRange, start: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <input
                  type="date"
                  value={filters.dateRange.end}
                  onChange={(e) => handleFilterChange("dateRange", { ...filters.dateRange, end: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
