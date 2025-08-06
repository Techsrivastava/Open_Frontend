"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import {
  MapPin,
  Clock,
  Users,
  Star,
  Search,
  Filter,
  Grid,
  List,
  Calendar,
  ArrowRight,
  RefreshCw,
  AlertCircle,
} from "lucide-react"

// Simple Button Component
const Button = ({ children, variant = "primary", size = "md", onClick, className = "", ...props }) => {
  const variants = {
    primary: "bg-[#0E2D33] hover:bg-[#0E2D33]/90 text-white",
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-900",
    outline: "border border-[#0E2D33] hover:bg-[#0E2D33]/5 text-[#0E2D33]",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  }

  return (
    <button
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

// Simple Badge Component
const Badge = ({ children, variant = "default" }) => {
  const variants = {
    default: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    danger: "bg-red-100 text-red-800",
  }

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  )
}

// Simple Search and Filter Bar
const SearchFilterBar = ({ onSearch, onFilterToggle, showFilters, viewMode, onViewModeChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search expeditions..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onFilterToggle}>
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>

          <div className="flex border border-gray-300 rounded-lg">
            <Button
              variant={viewMode === "grid" ? "primary" : "outline"}
              size="sm"
              onClick={() => onViewModeChange("grid")}
              className="rounded-r-none border-0"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "primary" : "outline"}
              size="sm"
              onClick={() => onViewModeChange("list")}
              className="rounded-l-none border-0"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Simple Filter Panel
const FilterPanel = ({ isOpen, categories, onCategoryChange, onPriceChange, onClearFilters }) => {
  if (!isOpen) return null

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button variant="outline" size="sm" onClick={onClearFilters}>
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Categories */}
        <div>
          <h4 className="font-medium mb-3">Categories</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category._id} className="flex items-center">
                <input
                  type="checkbox"
                  onChange={(e) => onCategoryChange(category._id, e.target.checked)}
                  className="mr-2 text-[#0E2D33] focus:ring-[#0E2D33]"
                />
                <span className="text-sm">{category.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="font-medium mb-3">Price Range</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="price"
                onChange={() => onPriceChange(0, 10000)}
                className="mr-2 text-[#0E2D33] focus:ring-[#0E2D33]"
              />
              <span className="text-sm">Under ₹10,000</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="price"
                onChange={() => onPriceChange(10000, 25000)}
                className="mr-2 text-[#0E2D33] focus:ring-[#0E2D33]"
              />
              <span className="text-sm">₹10,000 - ₹25,000</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="price"
                onChange={() => onPriceChange(25000, 50000)}
                className="mr-2 text-[#0E2D33] focus:ring-[#0E2D33]"
              />
              <span className="text-sm">₹25,000 - ₹50,000</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="price"
                onChange={() => onPriceChange(50000, 100000)}
                className="mr-2 text-[#0E2D33] focus:ring-[#0E2D33]"
              />
              <span className="text-sm">Above ₹50,000</span>
            </label>
          </div>
        </div>

        {/* Duration */}
        <div>
          <h4 className="font-medium mb-3">Duration</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm">1-3 Days</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm">4-7 Days</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm">1-2 Weeks</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm">2+ Weeks</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

// Expedition Card Component
const ExpeditionCard = ({ expedition, viewMode, onViewDetails }) => {
  const formatPrice = (price) => {
    return Number.parseFloat(price).toLocaleString("en-IN")
  }

  const getImageSrc = (images) => {
    if (images?.cardImage) return images.cardImage
    if (images?.main) return images.main
    if (images?.gallery && images.gallery.length > 0) return images.gallery[0]
    return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
  }

  const hasDiscount =
    expedition.offerPrice &&
    expedition.originalPrice &&
    Number.parseFloat(expedition.offerPrice) < Number.parseFloat(expedition.originalPrice)

  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
        <div className="flex">
          <div className="w-48 h-32 flex-shrink-0">
            <img
              src={getImageSrc(expedition.images) || "/placeholder.svg"}
              alt={expedition.name}
              className="w-full h-full object-cover rounded-l-lg"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
              }}
            />
          </div>
          <div className="flex-1 p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{expedition.name}</h3>
              <div className="flex gap-1">
                {expedition.isFeatured && <Badge variant="warning">Featured</Badge>}
                {expedition.isNew && <Badge variant="success">New</Badge>}
                {expedition.isTrending && <Badge variant="danger">Trending</Badge>}
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{expedition.description}</p>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {expedition.city}, {expedition.state}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {expedition.duration}
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                Max {expedition.maxParticipants}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                {hasDiscount ? (
                  <>
                    <span className="text-xl font-bold text-green-600">₹{formatPrice(expedition.offerPrice)}</span>
                    <span className="text-sm text-gray-500 line-through">₹{formatPrice(expedition.originalPrice)}</span>
                  </>
                ) : (
                  <span className="text-xl font-bold text-gray-900">
                    ₹{formatPrice(expedition.originalPrice || expedition.offerPrice)}
                  </span>
                )}
              </div>
              <Button onClick={() => onViewDetails(expedition)}>
                View Details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md hover:border-[#0E2D33]/20 transition-all overflow-hidden">
      <div className="relative">
        <img
          src={getImageSrc(expedition.images) || "/placeholder.svg"}
          alt={expedition.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
          }}
        />
        <div className="absolute top-3 left-3 flex gap-1">
          {expedition.isFeatured && <Badge variant="warning">Featured</Badge>}
          {expedition.isNew && <Badge variant="success">New</Badge>}
          {expedition.isTrending && <Badge variant="danger">Trending</Badge>}
        </div>
        {expedition.rating > 0 && (
          <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 flex items-center">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium ml-1">{expedition.rating}</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{expedition.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{expedition.description}</p>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            {expedition.city}, {expedition.state}
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {expedition.duration}
          </div>
        </div>

        {expedition.labels && expedition.labels.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {expedition.labels.slice(0, 2).map((label, index) => (
              <Badge key={index}>{label}</Badge>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center">
          <div>
            {hasDiscount ? (
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-[#0E2D33]">₹{formatPrice(expedition.offerPrice)}</span>
                <span className="text-sm text-gray-500 line-through">₹{formatPrice(expedition.originalPrice)}</span>
              </div>
            ) : (
              <span className="text-lg font-bold text-[#0E2D33]">
                ₹{formatPrice(expedition.originalPrice || expedition.offerPrice)}
              </span>
            )}
            <div className="text-xs text-gray-500">per person</div>
          </div>
          <Button onClick={() => onViewDetails(expedition)}>View Details</Button>
        </div>

        {expedition.batchDates && expedition.batchDates.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center text-xs text-gray-500">
              <Calendar className="w-3 h-3 mr-1" />
              Next batch: {new Date(expedition.batchDates[0].startDate).toLocaleDateString()}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Main Expedition Component
const Expedition = () => {
  const { category } = useParams()
  const navigate = useNavigate()

  const [expeditions, setExpeditions] = useState([])
  const [filteredExpeditions, setFilteredExpeditions] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState("grid")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategories, setSelectedCategories] = useState([])
  const [priceRange, setPriceRange] = useState([0, 1000000])

  // Fetch expeditions (only Expeditions category)
  const fetchExpeditions = async () => {
    try {
      setLoading(true)
      setError(null)

      // Always use the expeditions category endpoint
      const url = "https://openbacken-production.up.railway.app/api/packages/category/expeditions"

      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      if (!data?.success || !data?.data || !Array.isArray(data.data)) {
        throw new Error("Invalid expedition data received")
      }

      // Filter only active expeditions with correct category (extra safety)
      const activeExpeditions = data.data.filter(
        (expedition) =>
          expedition.isActive &&
          expedition.category &&
          expedition.category.name &&
          expedition.category.name.toLowerCase() === "expeditions"
      )
      setExpeditions(activeExpeditions)
      setFilteredExpeditions(activeExpeditions)
    } catch (error) {
      console.error("Error fetching expeditions:", error)
      setError("Failed to load expeditions. Please check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await fetch("https://openbacken-production.up.railway.app/api/categories")
      if (response.ok) {
        const data = await response.json()
        if (data?.success && data?.data) {
          setCategories(data.data)
        }
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  useEffect(() => {
    fetchExpeditions()
    fetchCategories()
  }, [category])

  // Apply filters
  useEffect(() => {
    let filtered = [...expeditions]

    // Search filter
    if (searchTerm) {
      const search = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (exp) =>
          exp.name.toLowerCase().includes(search) ||
          exp.description?.toLowerCase().includes(search) ||
          exp.city.toLowerCase().includes(search) ||
          exp.state.toLowerCase().includes(search),
      )
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((exp) => selectedCategories.includes(exp.category?._id))
    }

    // Price filter
    filtered = filtered.filter((exp) => {
      const price = Number.parseFloat(exp.offerPrice || exp.originalPrice)
      return price >= priceRange[0] && price <= priceRange[1]
    })

    setFilteredExpeditions(filtered)
  }, [expeditions, searchTerm, selectedCategories, priceRange])

  const handleCategoryChange = (categoryId, checked) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId])
    } else {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    }
  }

  const handlePriceChange = (min, max) => {
    setPriceRange([min, max])
  }

  const handleClearFilters = () => {
    setSearchTerm("")
    setSelectedCategories([])
    setPriceRange([0, 1000000])
  }

  const handleViewDetails = (expedition) => {
    navigate(`/packages/${expedition.slug || expedition._id}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#0E2D33] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading expeditions...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={fetchExpeditions}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0E2D33] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">
              {category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Expeditions` : "All Expeditions"}
            </h1>
            <p className="text-gray-200">Discover amazing adventures and expeditions</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Bar */}
        <SearchFilterBar
          onSearch={setSearchTerm}
          onFilterToggle={() => setShowFilters(!showFilters)}
          showFilters={showFilters}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Filter Panel */}
        <FilterPanel
          isOpen={showFilters}
          categories={categories}
          onCategoryChange={handleCategoryChange}
          onPriceChange={handlePriceChange}
          onClearFilters={handleClearFilters}
        />

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing {filteredExpeditions.length} of {expeditions.length} expeditions
          </p>
        </div>

        {/* Expeditions Grid/List */}
        {filteredExpeditions.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No expeditions found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
            <Button onClick={handleClearFilters}>Clear Filters</Button>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {filteredExpeditions.map((expedition) => (
              <ExpeditionCard
                key={expedition._id}
                expedition={expedition}
                viewMode={viewMode}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Expedition
