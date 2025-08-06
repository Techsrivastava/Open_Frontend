"use client"

import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect, useMemo } from "react"
import { Helmet } from "react-helmet-async"
import {
  Mountain,
  Calendar,
  Users,
  Star,
  ArrowRight,
  Filter,
  Search,
  Grid,
  List,
  ChevronDown,
  AlertCircle,
  RefreshCw,
  MapPin,
  Award,
  Shield,
  Heart,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react"

// Import your existing components
import TestimonialSection from "../../components/Testomonial/TestomonialSection"
import TravelListingPage from "../../components/TravelListingPage/TravelListingPage"
import TreksLayout from "../../components/TrekOverview/TrekOverview"
import ImageCarousel from "../../components/📌Carousel/CardCarousel"

// Custom Button Component
const Button = ({ children, className = "", variant = "default", size = "default", disabled = false, ...props }) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg"

  const variants = {
    default: "bg-orange-500 hover:bg-orange-600 text-white shadow-sm hover:shadow-md focus:ring-orange-500",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 bg-white focus:ring-gray-500",
    ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-500",
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md focus:ring-blue-500",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  )
}

// Badge Component
const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    default: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    danger: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
    orange: "bg-orange-100 text-orange-800",
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

// Breadcrumb Component
const Breadcrumb = ({ category }) => {
  const navigate = useNavigate()

  const categoryNames = {
    "backpacking-trips": "Backpacking Trips",
    treks: "Treks",
    "spiritual-trips": "Spiritual Trips",
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
      <button onClick={() => navigate("/")} className="hover:text-orange-600 transition-colors">
        Home
      </button>
      <ChevronRight className="w-4 h-4" />
      <span className="text-gray-900 font-medium">{categoryNames[category] || "Adventures"}</span>
    </nav>
  )
}

// Hero Section Component
const HeroSection = ({ category, packageCount, onSearchClick }) => {
  const categoryInfo = {
    "backpacking-trips": {
      title: "Backpacking Adventures",
      subtitle: "Explore India on a Budget",
      description:
        "Discover hidden gems and create unforgettable memories with our budget-friendly backpacking trips across India.",
      icon: <Users className="w-8 h-8" />,
      gradient: "from-green-500 to-teal-600",
      image:
        "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    },
    treks: {
      title: "Himalayan Treks",
      subtitle: "Conquer the Mountains",
      description:
        "Experience the thrill of trekking through the majestic Himalayas with our expert-guided adventures.",
      icon: <Mountain className="w-8 h-8" />,
      gradient: "from-blue-500 to-purple-600",
      image:
        "https://images.unsplash.com/photo-1464822759844-d150baec4ba5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    },
    "spiritual-trips": {
      title: "Spiritual Journeys",
      subtitle: "Find Inner Peace",
      description: "Embark on soul-enriching pilgrimages and spiritual tours to India's most sacred destinations.",
      icon: <Star className="w-8 h-8" />,
      gradient: "from-orange-500 to-red-600",
      image:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    },
  }

  const info = categoryInfo[category] || categoryInfo.treks

  return (
    <div className="relative bg-gray-900 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={info.image || "/placeholder.svg"} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
              {info.icon}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{info.title}</h1>
            <p className="text-xl md:text-2xl font-light mb-2 opacity-90">{info.subtitle}</p>
            <p className="text-lg opacity-80 max-w-2xl mx-auto mb-8">{info.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button onClick={onSearchClick} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg">
              <Search className="w-5 h-5 mr-2" />
              Explore {packageCount || 0} Adventures
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg bg-transparent"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Plan Your Journey
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">{packageCount || 0}+</div>
              <div className="text-sm opacity-80">Adventures</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">5000+</div>
              <div className="text-sm opacity-80">Happy Travelers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">4.8</div>
              <div className="text-sm opacity-80">Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm opacity-80">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/60" />
      </div>
    </div>
  )
}

// Features Section Component
const FeaturesSection = ({ category }) => {
  const features = {
    "backpacking-trips": [
      {
        icon: <Users className="w-6 h-6" />,
        title: "Group Adventures",
        description: "Meet like-minded travelers and create lasting friendships",
      },
      {
        icon: <Shield className="w-6 h-6" />,
        title: "Budget-Friendly",
        description: "Affordable packages without compromising on quality",
      },
      {
        icon: <MapPin className="w-6 h-6" />,
        title: "Hidden Gems",
        description: "Discover off-the-beaten-path destinations",
      },
      {
        icon: <Award className="w-6 h-6" />,
        title: "Local Experiences",
        description: "Authentic cultural immersion with local communities",
      },
    ],
    treks: [
      {
        icon: <Mountain className="w-6 h-6" />,
        title: "Expert Guides",
        description: "Certified mountain guides with years of experience",
      },
      {
        icon: <Shield className="w-6 h-6" />,
        title: "Safety First",
        description: "Comprehensive safety protocols and emergency support",
      },
      {
        icon: <Award className="w-6 h-6" />,
        title: "All Skill Levels",
        description: "From beginner-friendly to challenging expeditions",
      },
      {
        icon: <Heart className="w-6 h-6" />,
        title: "Eco-Friendly",
        description: "Sustainable trekking practices and Leave No Trace principles",
      },
    ],
    "spiritual-trips": [
      {
        icon: <Star className="w-6 h-6" />,
        title: "Sacred Sites",
        description: "Visit the most revered temples and pilgrimage destinations",
      },
      {
        icon: <Users className="w-6 h-6" />,
        title: "Spiritual Guides",
        description: "Knowledgeable guides well-versed in religious traditions",
      },
      {
        icon: <Shield className="w-6 h-6" />,
        title: "Comfortable Journey",
        description: "Well-planned itineraries with comfortable accommodations",
      },
      {
        icon: <Heart className="w-6 h-6" />,
        title: "Inner Peace",
        description: "Find tranquility and spiritual awakening",
      },
    ],
  }

  const categoryFeatures = features[category] || features.treks

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Adventures?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to providing exceptional experiences that create lasting memories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categoryFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Filter Bar Component
const FilterBar = ({ onFilterChange, onViewChange, viewMode, totalCount, onSearchToggle }) => {
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="text-gray-600 font-medium">{totalCount || 0} adventures found</span>
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="sm:hidden">
              <Filter className="w-4 h-4 mr-2" />
              Filters
              <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={onSearchToggle}>
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>

            <div className="hidden sm:flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => onViewChange("grid")}
                className="rounded-none border-0"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => onViewChange("list")}
                className="rounded-none border-0"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option>Any Duration</option>
                  <option>1-3 Days</option>
                  <option>4-7 Days</option>
                  <option>8+ Days</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option>Any Level</option>
                  <option>Easy</option>
                  <option>Moderate</option>
                  <option>Challenging</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option>Any Price</option>
                  <option>Under ₹5,000</option>
                  <option>₹5,000 - ₹15,000</option>
                  <option>Above ₹15,000</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option>All Locations</option>
                  <option>Uttarakhand</option>
                  <option>Himachal Pradesh</option>
                  <option>Kashmir</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Loading Skeleton Component
const LoadingSkeleton = () => (
  <div className="min-h-screen bg-gray-50">
    {/* Hero Skeleton */}
    <div className="bg-gray-300 h-96 animate-pulse"></div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="animate-pulse space-y-8">
        {/* Breadcrumb skeleton */}
        <div className="h-4 bg-gray-200 rounded w-48"></div>

        {/* Filter bar skeleton */}
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 rounded w-32"></div>
          <div className="flex gap-2">
            <div className="h-8 bg-gray-200 rounded w-20"></div>
            <div className="h-8 bg-gray-200 rounded w-20"></div>
          </div>
        </div>

        {/* Cards skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="h-56 bg-gray-200"></div>
              <div className="p-6 space-y-4">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="flex justify-between items-center">
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                  <div className="h-8 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

// Error Component
const ErrorState = ({ error, onRetry }) => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="max-w-md mx-auto text-center p-8">
      <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
        <AlertCircle className="w-10 h-10 text-red-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
      <p className="text-gray-600 mb-6">{error || "An unexpected error occurred"}</p>
      <Button onClick={onRetry} className="bg-orange-500 hover:bg-orange-600">
        <RefreshCw className="w-4 h-4 mr-2" />
        Try Again
      </Button>
    </div>
  </div>
)

// CTA Section Component
const CTASection = ({ category }) => {
  const navigate = useNavigate()

  return (
    <section className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for Your Next Adventure?</h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of travelers who have discovered amazing destinations with us
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => navigate("/contact")}
            className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 text-lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            Talk to Expert
          </Button>
          <Button
            onClick={() => navigate("/contact")}
            variant="outline"
            className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg"
          >
            <Mail className="w-5 h-5 mr-2" />
            Get Custom Quote
          </Button>
        </div>
      </div>
    </section>
  )
}

// Main Trek Component
const Trek = () => {
  const { category } = useParams()
  const navigate = useNavigate()
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [viewMode, setViewMode] = useState("grid")
  const [showSearch, setShowSearch] = useState(false)

  // Category configuration
  const categoryContent = useMemo(
    () => ({
      "backpacking-trips": {
        title: "Backpacking Trips in India | Budget Adventures | Open Door Expeditions",
        description:
          "Experience India like never before with our curated backpacking adventures. Explore unique destinations at budget-friendly prices.",
        keywords: "backpacking trips, budget travel, India adventures, youth travel",
        apiCategory: "Backpacking",
      },
      treks: {
        title: "Trekking Tours in India | Himalayas Treks | Open Door Expeditions",
        description:
          "Discover the best hiking and trekking trails across the Himalayas and beyond with Open Door Expeditions's expert-guided treks.",
        keywords: "treks in India, Himalayas trekking, hiking tours, mountain trails",
        apiCategory: "Trek",
      },
      "spiritual-trips": {
        title: "Spiritual Tours & Char Dham Yatra Packages | Open Door Expeditions",
        description:
          "Join soul-soothing spiritual journeys including Char Dham Yatra and more. Find peace and divine connection with Open Door Expeditions.",
        keywords: "spiritual tours, char dham yatra, Kedarnath, Badrinath, pilgrimage India",
        apiCategory: "Spiritual",
      },
    }),
    [],
  )

  const currentPath = category || "treks"
  const currentCategory = categoryContent[currentPath] || categoryContent["treks"]
  const cacheKey = `packages_${currentPath}`

  // Fetch packages function
  const fetchPackages = async () => {
    try {
      setLoading(true)
      setError(null)

      // Check cache first
      const cachedData = localStorage.getItem(cacheKey)
      if (cachedData) {
        try {
          const { data, timestamp } = JSON.parse(cachedData)
          // Use cache if it's less than 5 minutes old
          if (Date.now() - timestamp < 5 * 60 * 1000) {
            setPackages(Array.isArray(data) ? data : [])
            setLoading(false)
            return
          }
        } catch (cacheError) {
          console.warn("Cache parsing error:", cacheError)
          localStorage.removeItem(cacheKey)
        }
      }

      const response = await fetch("https://openbacken-production.up.railway.app/api/packages")

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (!data?.data || !Array.isArray(data.data)) {
        throw new Error("Invalid package data received")
      }

      let filteredPackages = data.data

      // Category filtering logic
      const categoryMap = {
        "spiritual-trips": "char dham",
        treks: "trekking",
        "backpacking-trips": "backpacking trips",
      }

      const categoryToFilter = categoryMap[currentPath]
      if (categoryToFilter) {
        filteredPackages = filteredPackages.filter((pkg) => {
          try {
            const categoryName = pkg?.category?.name?.toLowerCase()
            return categoryName === categoryToFilter
          } catch (filterError) {
            console.warn("Filter error for package:", pkg, filterError)
            return false
          }
        })
      } else if (currentCategory?.apiCategory) {
        filteredPackages = filteredPackages.filter((pkg) => {
          try {
            const categoryName = pkg?.category?.name?.toLowerCase()
            const targetCategory = currentCategory.apiCategory.toLowerCase()
            return categoryName === targetCategory
          } catch (filterError) {
            console.warn("Filter error for package:", pkg, filterError)
            return false
          }
        })
      }

      // Cache the filtered results
      localStorage.setItem(
        cacheKey,
        JSON.stringify({
          data: filteredPackages,
          timestamp: Date.now(),
        }),
      )

      setPackages(filteredPackages)
    } catch (error) {
      console.error("Error fetching packages:", error)
      setError("Failed to load adventures. Please check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  // Initial fetch
  useEffect(() => {
    fetchPackages()
  }, [currentPath, currentCategory?.apiCategory, cacheKey])

  // Handle retry
  const handleRetry = () => {
    localStorage.removeItem(cacheKey)
    fetchPackages()
  }

  // Handle filter changes
  const handleFilterChange = (filters) => {
    console.log("Filters changed:", filters)
  }

  // Handle view mode change
  const handleViewChange = (mode) => {
    setViewMode(mode)
  }

  // Handle search scroll
  const handleSearchClick = () => {
    const element = document.getElementById("packages-section")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setShowSearch(true)
    }
  }

  // Loading state
  if (loading) {
    return <LoadingSkeleton />
  }

  // Error state
  if (error) {
    return <ErrorState error={error} onRetry={handleRetry} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>{currentCategory.title}</title>
        <meta name="description" content={currentCategory.description} />
        <meta name="keywords" content={currentCategory.keywords} />
        <link rel="canonical" href={`https://www.opendoorexpeditions.com/${currentPath}`} />

        {/* Open Graph Meta */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={currentCategory.title} />
        <meta property="og:description" content={currentCategory.description} />
        <meta property="og:url" content={`https://www.opendoorexpeditions.com/${currentPath}`} />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png"
        />

        {/* Twitter Meta */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={currentCategory.title} />
        <meta name="twitter:description" content={currentCategory.description} />
        <meta
          name="twitter:image"
          content="https://res.cloudinary.com/dayjs5sjj/image/upload/v1740243794/Trippy/vhcjb2h9p7djnaejfnmq.png"
        />
      </Helmet>

      {/* Hero Section */}
      <HeroSection category={currentPath} packageCount={packages.length} onSearchClick={handleSearchClick} />

      {/* Features Section */}
      <FeaturesSection category={currentPath} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb category={currentPath} />

        {packages.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <Mountain className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No adventures found</h3>
            <p className="text-gray-600 mb-6">We couldn't find any adventures in this category right now.</p>
            <Button onClick={() => navigate("/")} variant="primary">
              <ArrowRight className="w-4 h-4 mr-2" />
              Explore All Adventures
            </Button>
          </div>
        ) : (
          <>
            {/* Filter Bar */}
            <FilterBar
              onFilterChange={handleFilterChange}
              onViewChange={handleViewChange}
              viewMode={viewMode}
              totalCount={packages.length}
              onSearchToggle={() => setShowSearch(!showSearch)}
            />

            {/* Packages Section */}
            <div id="packages-section" className="mt-8">
              {/* Trek Overview */}
              {/* <TreksLayout category={currentPath} /> */}

              {/* Travel Listing */}
              <TravelListingPage initialPackages={packages} viewMode={viewMode} />
            </div>
          </>
        )}
      </div>

      {/* CTA Section */}
      <CTASection category={currentPath} />

      {/* Additional Sections */}
      <ImageCarousel />
      <TestimonialSection />
    </div>
  )
}

export default Trek
