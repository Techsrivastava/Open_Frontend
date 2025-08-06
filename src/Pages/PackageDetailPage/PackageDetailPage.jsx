"use client"
import { useState, useEffect } from "react"
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  Clock,
  Users,
  Star,
  Heart,
  Share2,
  Download,
  X,
  ChevronLeft,
  Calendar,
  Shield,
  Info,
  ImageIcon,
} from "lucide-react"
import { Helmet } from "react-helmet-async"
import {
  FaRoute,
  FaTrain,
  FaPlane,
  FaCampground,
  FaUtensils,
  FaMountain,
  FaMapMarkerAlt,
  FaClock,
  FaChartLine,
  FaTachometerAlt,
  FaDumbbell,
  FaShoppingCart,
} from "react-icons/fa"
import { Link, useParams, useNavigate, useLocation } from "react-router-dom"
import ScrollTabs from "../../components/ScrollTabs/ScrollTabs"
import axios from "axios"
import { toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { useAuth } from "../../context/AuthContext"
import TravelModal from "../../modal/OneModal"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import ProfileCompletionModal from "../../components/ProfileCompletionModal/ProfileCompletionModal"
import BookingAuthFlow from "../../components/BookingAuthFlow/BookingAuthFlow"
import Price from "../../Price";

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import "./custom-scrollbar.css"

const PackageDetailPage = () => {
  const { slug } = useParams()
  const location = useLocation()
  const [packageData, setPackageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [open, setOpen] = useState(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedMonth, setSelectedMonth] = useState(null)
  const [showEnquiryModal, setShowEnquiryModal] = useState(false)
  const [activeInfoTab, setActiveInfoTab] = useState("overview")
  const { user, isProfileComplete } = useAuth()
  const navigate = useNavigate()
  const [isCheckingAuth, setIsCheckingAuth] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(location.state?.showProfileModal || false)
  const [showBookingFlow, setShowBookingFlow] = useState(false)
  const [showAuthFlow, setShowAuthFlow] = useState(false)
  const [showComingSoonModal, setShowComingSoonModal] = useState(false)
  const [showAllAmenities, setShowAllAmenities] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [activeImageTab, setActiveImageTab] = useState(0)

  useEffect(() => {
    // Show profile modal if redirected from signup/login with showProfileModal=true
    if (location.state?.showProfileModal) {
      setShowProfileModal(true)
    }
  }, [location.state])

  // Function to clean and format price data
  const cleanPrice = (price) => {
    if (typeof price === "string") {
      return Number(price.replace(/,/g, "")) || 0
    }
    return Number(price) || 0
  }

  // Function to format price for display
  const formatPrice = (price) => {
    if (typeof price === "string") {
      return Number(price.replace(/,/g, "")).toLocaleString("en-IN") || "0"
    }
    return Number(price).toLocaleString("en-IN") || "0"
  }

  // Function to initialize package data
  const initializePackageData = (data) => {
    if (!data) return null
    return {
      ...data,
      originalPrice: cleanPrice(data.originalPrice),
      offerPrice: cleanPrice(data.offerPrice),
      advancePayment: cleanPrice(data.advancePayment),
      additionalServices:
        data.additionalServices?.map((service) => ({
          ...service,
          price: cleanPrice(service.price),
        })) || [],
      batchDates:
        data.batchDates?.map((batch) => ({
          ...batch,
          price: cleanPrice(batch.price),
        })) || [],
    }
  }

  useEffect(() => {
    const fetchPackageData = async () => {
      const cacheKey = `package_${slug}`
      const cacheTimeKey = `package_${slug}_time`
      const cacheDuration = 5 * 60 * 1000 // 5 minutes

      const cachedData = localStorage.getItem(cacheKey)
      const cachedTime = localStorage.getItem(cacheTimeKey)

      if (cachedData && cachedTime && Date.now() - cachedTime < cacheDuration) {
        try {
          const parsedData = JSON.parse(cachedData)
          if (parsedData && typeof parsedData === "object") {
            setPackageData(initializePackageData(parsedData))
            setLoading(false)
            return
          }
        } catch (err) {
          console.error("Error parsing cached data:", err)
          localStorage.removeItem(cacheKey)
          localStorage.removeItem(cacheTimeKey)
        }
      }

      setLoading(true)
      try {
        const response = await axios.get(`https://openbacken-production.up.railway.app/api/packages/slug/${slug}`, {
          params: {
            _t: Date.now(), // Add timestamp to prevent caching
          },
        })

        if (response.data && response.data.success && response.data.data) {
          const packageData = response.data.data

          // Validate package data
          if (!packageData._id || !packageData.name) {
            throw new Error("Invalid package data")
          }

          localStorage.setItem(cacheKey, JSON.stringify(packageData))
          localStorage.setItem(cacheTimeKey, Date.now().toString())
          setPackageData(initializePackageData(packageData))
        } else {
          throw new Error("Invalid response format")
        }
      } catch (err) {
        console.error("Error fetching package:", err)
        setError(err.message || "Failed to load package details")
        setPackageData(null)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchPackageData()
    }
  }, [slug])

  // Clear cache when component unmounts
  useEffect(() => {
    return () => {
      if (slug) {
        localStorage.removeItem(`package_${slug}`)
      }
    }
  }, [slug])

  const openModal = (index) => {
    setCurrentIndex(index)
    setIsModalOpen(true)
  }

  const closeModal = () => setIsModalOpen(false)

  const goToNext = () => {
    if (packageData?.images?.gallery) {
      setCurrentIndex((prevIndex) => (prevIndex === packageData.images.gallery.length - 1 ? 0 : prevIndex + 1))
    }
  }

  const goToPrevious = () => {
    if (packageData?.images?.gallery) {
      setCurrentIndex((prevIndex) => (prevIndex === 0 ? packageData.images.gallery.length - 1 : prevIndex - 1))
    }
  }

  const toggleAccordion = (index) => {
    setOpen(open === index ? null : index)
  }

  // Group batch dates by month
  const groupedDates = packageData?.batchDates?.reduce((acc, batch) => {
    const month = new Date(batch.startDate).toLocaleString("default", { month: "long", year: "numeric" })
    if (!acc[month]) {
      acc[month] = []
    }
    acc[month].push(batch)
    return acc
  }, {})

  // Function to handle profile completion
  const handleProfileComplete = (updatedUser) => {
    setShowProfileModal(false)

    // If we have updated user data, use it
    if (updatedUser) {
      // If there's a redirect path after profile completion, navigate there
      if (location.state?.redirectAfterProfile) {
        navigate(location.state.redirectAfterProfile, {
          state: {
            packageData: location.state.packageData,
            fromProfileUpdate: true,
          },
        })
      } else {
        // If no redirect path, show the booking flow
        setShowBookingFlow(true)
      }
    }
  }

  // Helper to check profile completeness
  const profileIsComplete = user && user.name && user.email && user.phone && user.location

  // Book Now button click handler (robust UX)
  const handleBookNow = (selectedBatch) => {
    if (!user) {
      navigate("/login", {
        state: {
          from: `/booking/${packageData?._id}`,
          packageData: packageData,
          selectedBatch: selectedBatch || null,
        },
      })
      return
    }

    if (!profileIsComplete) {
      setShowProfileModal(true)
      return
    }

    navigate(`/booking/${packageData?._id}`, {
      state: {
        packageData: packageData,
        selectedBatch: selectedBatch || null,
      },
    })
  }

  // Update handleDateClick to use new handleBookNow
  const handleDateClick = (date) => {
    if (!packageData || !packageData.batchDates) {
      toast.error("Package dates not available")
      return
    }

    const selectedBatch = packageData.batchDates.find((batch) => {
      const startDate = new Date(batch.startDate)
      const endDate = new Date(batch.endDate)
      const clickedDate = new Date(date)

      startDate.setHours(0, 0, 0, 0)
      endDate.setHours(0, 0, 0, 0)
      clickedDate.setHours(0, 0, 0, 0)

      return clickedDate >= startDate && clickedDate <= endDate
    })

    if (selectedBatch) {
      handleBookNow(selectedBatch)
    } else {
      toast.error("Selected date is not available for booking")
    }
  }

  // Handle enquiry button click
  const handleEnquiry = () => {
    setShowEnquiryModal(true)
  }

  // Navigate to previous month
  const goToPreviousMonth = () => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    setCurrentMonth(newMonth)
    // Update selected month for available dates
    const monthKey = newMonth.toLocaleString("default", { month: "long", year: "numeric" })
    if (groupedDates && groupedDates[monthKey]) {
      setSelectedMonth(monthKey)
      // Find the index of this month in the grouped dates
      const monthIndex = Object.keys(groupedDates).indexOf(monthKey)
      if (monthIndex >= 0) {
        setOpen(monthIndex)
      }
    }
  }

  // Navigate to next month
  const goToNextMonth = () => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    setCurrentMonth(newMonth)
    // Update selected month for available dates
    const monthKey = newMonth.toLocaleString("default", { month: "long", year: "numeric" })
    if (groupedDates && groupedDates[monthKey]) {
      setSelectedMonth(monthKey)
      // Find the index of this month in the grouped dates
      const monthIndex = Object.keys(groupedDates).indexOf(monthKey)
      if (monthIndex >= 0) {
        setOpen(monthIndex)
      }
    }
  }

  // Get days in month
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  // Get first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  // Format date to display in a readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  // Check if a date is available for booking
  const isDateAvailable = (date) => {
    if (!packageData?.batchDates?.length) return false
    return packageData.batchDates.some((batch) => {
      const startDate = new Date(batch.startDate)
      const endDate = new Date(batch.endDate)
      const currentDate = new Date()
      const clickedDate = new Date(date)

      // Set all dates to start of day for comparison
      startDate.setHours(0, 0, 0, 0)
      endDate.setHours(0, 0, 0, 0)
      currentDate.setHours(0, 0, 0, 0)
      clickedDate.setHours(0, 0, 0, 0)

      return clickedDate >= startDate && clickedDate <= endDate && clickedDate >= currentDate
    })
  }

  // Check if a date is a start date of any batch
  const isStartDate = (date) => {
    if (!packageData?.batchDates?.length) return false
    return packageData.batchDates.some((batch) => {
      const startDate = new Date(batch.startDate)
      const currentDate = new Date()
      startDate.setHours(0, 0, 0, 0)
      currentDate.setHours(0, 0, 0, 0)
      date.setHours(0, 0, 0, 0)
      return date.getTime() === startDate.getTime() && date >= currentDate
    })
  }

  // Check if a date is in the past
  const isPastDate = (date) => {
    const currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0)
    date.setHours(0, 0, 0, 0)
    return date < currentDate
  }

  // Generate calendar days - only show current month and future months
  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth)
    const firstDay = getFirstDayOfMonth(currentMonth)
    const days = []
    const currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0)

    // Adjust for Monday as first day of week (0 = Monday, 6 = Sunday)
    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < adjustedFirstDay; i++) {
      days.push(null)
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i)
      days.push(dayDate)
    }

    return days
  }

  // Function to determine if text is short or long
  const isShortText = (text) => {
    if (!text) return true
    return text.length < 20 // Adjust this threshold as needed
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#0E2D33]/20 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-[#0E2D33] rounded-full animate-spin"></div>
          </div>
          <p className="text-[#0E2D33] font-medium">Loading adventure...</p>
        </div>
      </div>
    )
  }

  if (error || !packageData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center space-y-6 max-w-md mx-auto px-6">
          <div className="w-24 h-24 mx-auto bg-red-100 rounded-full flex items-center justify-center">
            <X className="w-12 h-12 text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Adventure Not Found</h2>
            <p className="text-gray-600">
              {error || "The package you're looking for doesn't exist or has been removed."}
            </p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center px-6 py-3 bg-[#0E2D33] text-white rounded-xl hover:bg-[#FF8744] transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Adventures
          </Link>
        </div>
      </div>
    )
  }

  const trekInfoArray = Array.isArray(packageData?.trekInfo) ? packageData?.trekInfo : []
  const normalize = (str) => str?.replace(/\s+/g, "").toLowerCase()
  const getTrekInfoValue = (key) =>
    trekInfoArray.find((info) => normalize(info?.title) === normalize(key))?.value ?? "Not specified"

  const details = [
    { icon: <FaTrain className="text-[#0E2D33]" />, label: "Rail Head", value: getTrekInfoValue("rail head") },
    {
      icon: <FaMapMarkerAlt className="text-[#0E2D33]" />,
      label: "Region",
      value: packageData?.location ?? "Not specified",
    },
    { icon: <FaPlane className="text-[#0E2D33]" />, label: "Airport", value: getTrekInfoValue("airport") },
    { icon: <FaCampground className="text-[#0E2D33]" />, label: "Base Camp", value: getTrekInfoValue("base camp") },
    { icon: <FaClock className="text-[#0E2D33]" />, label: "Best Season", value: getTrekInfoValue("best season") },
    {
      icon: <FaMapMarkerAlt className="text-[#0E2D33]" />,
      label: "Service From",
      value: getTrekInfoValue("service from"),
    },
    { icon: <FaChartLine className="text-[#0E2D33]" />, label: "Grade", value: getTrekInfoValue("grade") },
    { icon: <FaCampground className="text-[#0E2D33]" />, label: "Stay", value: getTrekInfoValue("stay") },
    { icon: <FaRoute className="text-[#0E2D33]" />, label: "Trail Type", value: getTrekInfoValue("trail type") },
    { icon: <FaClock className="text-[#0E2D33]" />, label: "Duration", value: getTrekInfoValue("duration") },
    { icon: <FaUtensils className="text-[#0E2D33]" />, label: "Meals", value: getTrekInfoValue("meal") },
    {
      icon: <FaMountain className="text-[#0E2D33]" />,
      label: "Maximum Altitude",
      value: getTrekInfoValue("maximum altitude"),
    },
    {
      icon: <FaTachometerAlt className="text-[#0E2D33]" />,
      label: "Approx Trekking KM",
      value: getTrekInfoValue("approx trekking km"),
    },
    {
      icon: <FaDumbbell className="text-[#0E2D33]" />,
      label: "Fitness Required",
      value: getTrekInfoValue("fitnessrequired"),
    },
  ]

  // Group details into categories for better organization
  const categories = {
    location: details.slice(0, 3),
    accommodation: details.slice(3, 8),
    trekDetails: details.slice(8, 14),
  }

  // Calculate discount percentage
  const calculateDiscount = () => {
    if (!packageData.originalPrice || !packageData.offerPrice) return 0
    const discount = ((packageData.originalPrice - packageData.offerPrice) / packageData.originalPrice) * 100
    return Math.round(discount)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Helmet>
        <title>{packageData?.name || "Open Door Expeditions - Adventure Detail"}</title>
        <meta
          name="description"
          content={packageData?.description || "Explore Open Door Expeditions's best adventure packages."}
        />
      </Helmet>

      {/* Modern Hero Section */}
      <div className="relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E2D33]/5 to-[#FF8744]/5"></div>

        {/* Breadcrumb */}
        <div className="relative z-10 border-b border-slate-200/50 backdrop-blur-sm bg-white/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center space-x-2 text-sm">
              <Link to="/" className="text-slate-600 hover:text-[#0E2D33] transition-colors font-medium">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-slate-400" />
              <Link to="/packages" className="text-slate-600 hover:text-[#0E2D33] transition-colors font-medium">
                Adventures
              </Link>
              <ChevronRight className="w-4 h-4 text-slate-400" />
              <span className="text-[#0E2D33] font-semibold truncate">{packageData?.name}</span>
            </nav>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Title Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-[#0E2D33]/10 rounded-full mb-4">
              <FaMountain className="w-4 h-4 text-[#0E2D33] mr-2" />
              <span className="text-[#0E2D33] font-semibold text-sm">Premium Adventure</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 leading-tight">
              {packageData?.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-6 text-slate-600">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-[#FF8744] text-[#FF8744]" />
                <span className="font-semibold">4.8</span>
                <span>(127 reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#0E2D33]" />
                <span>{packageData?.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#0E2D33]" />
                <span>{getTrekInfoValue("duration") || packageData?.duration}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <button className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300">
              <Heart className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-700">Save</span>
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300">
              <Share2 className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-700">Share</span>
            </button>
            {packageData?.pdf && (
              <a
                href={packageData.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <Download className="w-5 h-5 text-slate-600" />
                <span className="font-medium text-slate-700">Itinerary</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Image Gallery Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200/50">
          {/* Main Image Display */}
          <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
            <img
              src={
                packageData?.images?.gallery?.[activeImageTab] || packageData?.images?.cardImage || "/placeholder.svg"
              }
              alt={packageData?.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = "https://via.placeholder.com/1200x800?text=Adventure+Image"
              }}
            />

            {/* Overlay Elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

            {/* Discount Badge */}
            {calculateDiscount() > 0 && (
              <div className="absolute top-6 left-6 bg-[#FF8744] text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg animate-pulse">
                {calculateDiscount()}% OFF
              </div>
            )}

            {/* View All Photos Button */}
            <button
              onClick={() => openModal(activeImageTab)}
              className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm text-slate-900 px-6 py-3 rounded-xl font-semibold hover:bg-white transition-all duration-300 shadow-lg flex items-center gap-2"
            >
              <ImageIcon className="w-5 h-5" />
              View All Photos ({packageData?.images?.gallery?.length || 1})
            </button>

            {/* Navigation Arrows */}
            {packageData?.images?.gallery?.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setActiveImageTab(activeImageTab === 0 ? packageData.images.gallery.length - 1 : activeImageTab - 1)
                  }
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all duration-300 shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6 text-slate-900" />
                </button>
                <button
                  onClick={() =>
                    setActiveImageTab(activeImageTab === packageData.images.gallery.length - 1 ? 0 : activeImageTab + 1)
                  }
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all duration-300 shadow-lg"
                >
                  <ChevronRight className="w-6 h-6 text-slate-900" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Gallery */}
          {packageData?.images?.gallery?.length > 1 && (
            <div className="p-6 border-t border-slate-100">
              <Swiper
                slidesPerView={2}
                spaceBetween={12}
                breakpoints={{
                  640: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                  1024: { slidesPerView: 6 },
                }}
                modules={[Navigation]}
                navigation
                className="thumbnail-swiper"
              >
                {packageData.images.gallery.map((image, index) => (
                  <SwiperSlide key={index}>
                    <button
                      onClick={() => setActiveImageTab(index)}
                      className={`relative w-full h-20 md:h-24 rounded-xl overflow-hidden transition-all duration-300 ${
                        activeImageTab === index
                          ? "ring-3 ring-[#0E2D33] ring-offset-2 scale-105"
                          : "hover:scale-105 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${packageData?.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null
                          e.target.src = "https://via.placeholder.com/200x150?text=Image"
                        }}
                      />
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats Cards */}
            {/* Enhanced Trek Information Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {/* Duration Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">
                  {getTrekInfoValue("duration") || packageData?.duration}
                </p>
                <p className="text-slate-600 text-sm">Duration</p>
              </div>

              {/* Best Season Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FF8744] to-[#FF8744]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FaClock className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">{getTrekInfoValue("best season")}</p>
                <p className="text-slate-600 text-sm">Best Season</p>
              </div>

              {/* Grade Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FaChartLine className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">{getTrekInfoValue("grade")}</p>
                <p className="text-slate-600 text-sm">Grade</p>
              </div>

              {/* Service From Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FF8744] to-[#FF8744]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FaMapMarkerAlt className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">{getTrekInfoValue("service from")}</p>
                <p className="text-slate-600 text-sm">Service From</p>
              </div>
            </div>

            {/* Additional Trek Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {/* Max Altitude Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FaMountain className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">{getTrekInfoValue("maximum altitude")}</p>
                <p className="text-slate-600 text-sm">Max Altitude</p>
              </div>

              {/* Stay Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FF8744] to-[#FF8744]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FaCampground className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">{getTrekInfoValue("stay")}</p>
                <p className="text-slate-600 text-sm">Stay</p>
              </div>

              {/* Trail Type Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FaRoute className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">{getTrekInfoValue("trail type")}</p>
                <p className="text-slate-600 text-sm">Trail Type</p>
              </div>

              {/* Group Size Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FF8744] to-[#FF8744]/80 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-slate-900 text-lg mb-1">2-12</p>
                <p className="text-slate-600 text-sm">Group Size</p>
              </div>
            </div>

            {/* Description Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0E2D33] rounded-lg flex items-center justify-center">
                  <Info className="w-5 h-5 text-white" />
                </div>
                About This Adventure
              </h2>
              <p className="text-slate-700 leading-relaxed text-lg">{packageData?.description}</p>
            </div>

            {/* Trek Information Tabs */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
              {/* Tab Navigation */}
              <div className="border-b border-slate-100">
                <div className="flex overflow-x-auto">
                  {["overview", "details", "accommodation"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveInfoTab(tab)}
                      className={`px-8 py-4 font-semibold text-sm whitespace-nowrap transition-all duration-300 ${
                        activeInfoTab === tab
                          ? "text-[#0E2D33] border-b-3 border-[#0E2D33] bg-[#0E2D33]/5"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {activeInfoTab === "overview" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Trek Overview</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {details.slice(0, 8).map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                        >
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900">{item.label}</p>
                            <p className="text-slate-600 text-sm mt-1">{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeInfoTab === "details" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Trek Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {categories.trekDetails.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                        >
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900">{item.label}</p>
                            <p className="text-slate-600 text-sm mt-1">{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeInfoTab === "accommodation" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Accommodation & Location</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[...categories.location, ...categories.accommodation].map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                        >
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900">{item.label}</p>
                            <p className="text-slate-600 text-sm mt-1">{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                {/* Price Header */}
                <div className="bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 p-6 text-white">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-3xl font-bold"><Price amountINR={packageData?.offerPrice} /></span>
                    {packageData?.originalPrice > packageData?.offerPrice && (
                      <span className="text-lg text-white/70 line-through">
                        <Price amountINR={packageData?.originalPrice} />
                      </span>
                    )}
                  </div>
                  <p className="text-white/80">per person</p>
                  {calculateDiscount() > 0 && (
                    <div className="inline-flex items-center px-3 py-1 bg-[#FF8744] text-white text-sm font-bold rounded-full mt-3">
                      Save {calculateDiscount()}%
                    </div>
                  )}
                </div>

                {/* Booking Content */}
                <div className="p-6 space-y-6">
                  {/* Date Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-3">
                      Choose Your Adventure Date
                    </label>
                    <div className="space-y-3">
                      {packageData?.batchDates?.slice(0, 3).map((batch, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedDate(batch)}
                          className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                            selectedDate?.startDate === batch.startDate
                              ? "border-[#0E2D33] bg-[#0E2D33]/5 shadow-lg"
                              : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-semibold text-slate-900">
                                {formatDate(batch.startDate)} - {formatDate(batch.endDate)}
                              </p>
                              <p className="text-sm text-slate-600 mt-1">Available for booking</p>
                            </div>
                            <Calendar className="w-5 h-5 text-slate-400" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Booking Amount */}
                  <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-700 font-medium">Book now with</span>
                      <span className="font-bold text-slate-900 text-lg">
                        ₹{formatPrice(packageData?.advancePayment)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">Pay remaining amount later</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-4">
                    <button
                      onClick={() => handleBookNow(selectedDate)}
                      className="w-full bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 text-white py-4 rounded-xl font-bold text-lg hover:from-[#FF8744] hover:to-[#FF8744]/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      {isCheckingAuth ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                          Checking...
                        </div>
                      ) : (
                        "Reserve Your Spot"
                      )}
                    </button>

                    <p className="text-center text-sm text-slate-600">You won't be charged yet</p>

                    <button
                      onClick={handleEnquiry}
                      className="w-full border-2 border-slate-200 text-slate-700 py-3 rounded-xl font-semibold hover:border-[#0E2D33] hover:text-[#0E2D33] transition-all duration-300"
                    >
                      Ask Questions
                    </button>
                  </div>

                  {user && !profileIsComplete && (
                    <div className="text-xs text-red-500 text-center bg-red-50 p-3 rounded-lg">
                      Please complete your profile to continue booking.
                    </div>
                  )}

                  {/* Enhanced Trust Indicators */}
                  <div className="pt-6 border-t border-slate-100">
                    <div className="grid grid-cols-2 gap-6 text-center">
                      <div className="flex flex-col items-center group">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                          <Shield className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-sm text-slate-600 font-semibold">Secure Booking</span>
                        <span className="text-xs text-slate-500 mt-1">SSL Protected</span>
                      </div>
                      <div className="flex flex-col items-center group">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#FF8744] to-[#FF8744]/80 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                          <Star className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-sm text-slate-600 font-semibold">Verified Host</span>
                        <span className="text-xs text-slate-500 mt-1">4.8★ Rating</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar and ScrollTabs Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enhanced Calendar Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                {/* Calendar Header */}
                <div className="bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 p-6 text-white">
                  <div className="flex justify-between items-center mb-4">
                    <button onClick={goToPreviousMonth} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h3 className="text-xl font-bold">
                      {currentMonth.toLocaleString("default", { month: "long", year: "numeric" })}
                    </h3>
                    <button onClick={goToNextMonth} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-white/80 text-sm">Select your adventure date</p>
                </div>

                <div className="p-6">
                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1 text-center text-sm mb-4">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                      <div key={index} className="text-slate-500 font-semibold py-3 text-xs">
                        {day}
                      </div>
                    ))}
                    {generateCalendarDays().map((date, index) => {
                      if (!date) {
                        return <div key={index} className="p-3"></div>
                      }
                      const isAvailable = isDateAvailable(date)
                      const isStart = isStartDate(date)
                      const isPast = isPastDate(date)
                      return (
                        <div
                          key={index}
                          onClick={() => isAvailable && !isPast && handleDateClick(date)}
                          className={`p-3 rounded-xl text-sm flex items-center justify-center cursor-pointer transition-all duration-300 font-medium ${
                            isStart && !isPast
                              ? "bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 text-white font-bold shadow-lg transform scale-105"
                              : isAvailable && !isPast
                                ? "bg-gradient-to-r from-green-100 to-green-200 text-green-800 hover:from-green-200 hover:to-green-300 shadow-md"
                                : isPast
                                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                  : "hover:bg-slate-100 text-slate-600"
                          }`}
                        >
                          {date.getDate()}
                        </div>
                      )
                    })}
                  </div>

                  {/* Available Dates Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/80 rounded-lg flex items-center justify-center">
                        <Calendar className="w-3 h-4 text-white" />
                      </div>
                      <h4 className="font-bold text-slate-900">Available Dates</h4>
                    </div>

                    <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
                      {Object.entries(groupedDates || {}).length > 0 ? (
                        Object.entries(groupedDates || {}).map(([month, batches], index) => (
                          <div key={index} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                            <button
                              className={`w-full flex justify-between items-center p-4 text-left transition-all duration-300 ${
                                open === index
                                  ? "bg-gradient-to-r from-[#0E2D33]/10 to-[#0E2D33]/5 text-[#0E2D33]"
                                  : "bg-white hover:bg-slate-50"
                              }`}
                              onClick={() => {
                                toggleAccordion(index)
                                setSelectedMonth(month)
                              }}
                            >
                              <span className="font-semibold">{month}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs bg-[#0E2D33]/10 text-[#0E2D33] px-2 py-1 rounded-full">
                                  {batches.length} dates
                                </span>
                                {open === index ? (
                                  <ChevronDown className="h-4 w-4" />
                                ) : (
                                  <ChevronRight className="h-4 w-4" />
                                )}
                              </div>
                            </button>
                            {open === index && (
                              <div className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 border-t border-slate-200">
                                <div className="space-y-3">
                                  {batches.map((batch, batchIndex) => (
                                    <div
                                      key={batchIndex}
                                      className="p-4 bg-white border-l-4 border-[#0E2D33] hover:border-[#FF8744] hover:bg-[#0E2D33]/5 cursor-pointer rounded-r-xl transition-all duration-300 shadow-sm hover:shadow-md group"
                                      onClick={() => handleBookNow(batch)}
                                    >
                                      <div className="flex justify-between items-center">
                                        <div>
                                          <div className="font-semibold text-slate-900 mb-1">
                                            {formatDate(batch.startDate)}
                                          </div>
                                          <div className="text-[#0E2D33] text-xs flex items-center">
                                            <div className="w-2 h-2 bg-[#0E2D33] rounded-full mr-2 group-hover:bg-[#FF8744] transition-colors"></div>
                                            Available for booking
                                          </div>
                                        </div>
                                        <div className="text-right">
                                          <div className="text-sm font-bold text-slate-900">
                                            ₹{formatPrice(batch.price || packageData?.offerPrice)}
                                          </div>
                                          <div className="text-xs text-slate-500">per person</div>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-slate-500">
                          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Calendar className="w-8 h-8 text-slate-300" />
                          </div>
                          <p className="font-medium text-slate-600 mb-2">No scheduled dates available</p>
                          <p className="text-sm text-slate-500">Please send an enquiry for custom dates</p>
                          <button
                            onClick={handleEnquiry}
                            className="mt-4 px-6 py-2 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition-colors text-sm font-medium"
                          >
                            Send Enquiry
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ScrollTabs Section */}
          <div className="lg:col-span-2">

            <ScrollTabs packageData={packageData} />
          </div>
        
        </div>
      </div>

      {/* Mobile Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-4 shadow-2xl z-50 md:hidden border-t border-slate-200">
        <div className="flex justify-between items-center">
          <div className="text-left">
            <p className="text-xs text-slate-500 font-medium">Total Price</p>
            <div className="flex items-baseline gap-2">
              {packageData?.originalPrice > packageData?.offerPrice && (
                <span className="text-slate-400 line-through text-sm">₹{formatPrice(packageData?.originalPrice)}</span>
              )}
              <span className="text-xl font-bold text-slate-900">₹{formatPrice(packageData?.offerPrice)}</span>
            </div>
            <p className="text-xs text-[#0E2D33] font-semibold">
              Pay only ₹{formatPrice(packageData?.advancePayment)} to book
            </p>
          </div>
          <button
            onClick={() => handleBookNow(selectedDate)}
            className="px-6 py-3 bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 text-white rounded-xl font-bold hover:from-[#FF8744] hover:to-[#FF8744]/90 transition-all duration-300 shadow-lg"
          >
            {isCheckingAuth ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                Checking...
              </div>
            ) : (
              "Book Now"
            )}
          </button>
        </div>
      </div>

      {/* Image Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/95 z-[999999] flex items-center justify-center p-4" onClick={closeModal}>
          <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300 z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative">
              <img
                src={packageData?.images?.gallery?.[currentIndex] || "/placeholder.svg"}
                alt={`Gallery image ${currentIndex + 1}`}
                className="w-full h-auto max-h-[85vh] object-contain mx-auto rounded-lg"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = "https://via.placeholder.com/1200x800?text=Adventure+Image"
                }}
              />

              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="text-white text-center mt-4 font-medium">
              {currentIndex + 1} / {packageData?.images?.gallery?.length || 0}
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showEnquiryModal && <TravelModal onClose={() => setShowEnquiryModal(false)} />}

      {user && !profileIsComplete && showProfileModal && (
        <ProfileCompletionModal
          isOpen={true}
          onClose={() => {}}
          onComplete={handleProfileComplete}
          redirectUrl={`/booking/${packageData?._id}`}
        />
      )}

      {showAuthFlow && <BookingAuthFlow packageData={packageData} onClose={() => setShowAuthFlow(false)} />}

      {showComingSoonModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowComingSoonModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-700 p-2"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#0E2D33]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaShoppingCart className="h-10 w-10 text-[#0E2D33]" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Coming Soon!</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We're working hard to bring you the booking feature. Stay tuned for updates!
              </p>
              <button
                onClick={() => setShowComingSoonModal(false)}
                className="w-full bg-[#0E2D33] text-white py-3 rounded-xl font-semibold hover:bg-[#FF8744] transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PackageDetailPage
