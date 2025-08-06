"use client"
import { useState, useEffect, useMemo, useRef } from "react"
import { useNavigate, useParams, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { toast } from "react-toastify"
import axios from "axios"
import ProfileCompletionModal from "../../components/ProfileCompletionModal/ProfileCompletionModal"
import CouponSection from "../../components/CouponSection"
import { formatDate, formatPrice } from "../../utils/formatters"
import {
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiClock,
  FiStar,
  FiShield,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiInfo,
} from "react-icons/fi"
import { FaShoppingCart, FaMountain, FaPlus, FaMinus, FaCalendarAlt, FaCheckCircle } from "react-icons/fa"
import Lottie from "lottie-react"
import bookingLoader from "../../assets/booking-loader.json"
import Price from "../../Price";

const BookingPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  // Existing state
  const [packageData, setPackageData] = useState(location.state?.packageData || null)
  const [loading, setLoading] = useState(true)
  const [selectedBatch, setSelectedBatch] = useState(null)
  const [numberOfSeats, setNumberOfSeats] = useState(1)
  const [paymentType, setPaymentType] = useState("full")
  const [selectedAddons, setSelectedAddons] = useState([])
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [error, setError] = useState(null)
  const [activeMonth, setActiveMonth] = useState("")
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [showComingSoonModal, setShowComingSoonModal] = useState(false)
  const [showBookingLoader, setShowBookingLoader] = useState(false)
  const [bookingLoaderText, setBookingLoaderText] = useState("Your booking is being created. Please wait...")
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false)

  // New coupon-related state
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponDiscount, setCouponDiscount] = useState(0)
  const timeoutRef = useRef()

  // Helper to parse price strings with commas
  const parsePrice = (val) => Number(String(val).replace(/,/g, "")) || 0

  // Updated price calculations with coupon discount
  const subtotal = useMemo(() => {
    if (!packageData) return 0
    let pricePerSeat = parsePrice(packageData.offerPrice) || parsePrice(packageData.originalPrice)
    if (
      selectedBatch &&
      selectedBatch.price !== undefined &&
      !isNaN(parsePrice(selectedBatch.price)) &&
      parsePrice(selectedBatch.price) > 0
    ) {
      pricePerSeat = parsePrice(selectedBatch.price)
    }
    const addonsTotal = selectedAddons.reduce((acc, addon) => acc + (parsePrice(addon.price) || 0) * numberOfSeats, 0)
    return pricePerSeat * numberOfSeats + addonsTotal
  }, [packageData, selectedBatch, numberOfSeats, selectedAddons])

  const total = useMemo(() => subtotal - couponDiscount, [subtotal, couponDiscount])

  const advanceAmount = useMemo(() => {
    if (!packageData) return 0
    // Always use advancePayment if it's a valid number
    const advance = parsePrice(packageData.advancePayment)
    if (!isNaN(advance) && advance > 0) {
      return advance * numberOfSeats
    }
    // fallback logic if advancePayment is not set
    let pricePerSeat = parsePrice(packageData.offerPrice) || parsePrice(packageData.originalPrice)
    if (
      selectedBatch &&
      selectedBatch.price !== undefined &&
      !isNaN(parsePrice(selectedBatch.price)) &&
      parsePrice(selectedBatch.price) > 0
    ) {
      pricePerSeat = parsePrice(selectedBatch.price)
    }
    const basePrice = pricePerSeat * numberOfSeats
    const discountedBasePrice = basePrice - (appliedCoupon ? Math.min(couponDiscount, basePrice) : 0)
    const baseAdvance = discountedBasePrice * 0.5
    return Math.max(baseAdvance, discountedBasePrice * 0.3)
  }, [packageData, selectedBatch, numberOfSeats, appliedCoupon, couponDiscount])

  // Group batches by month
  const batchesByMonth = useMemo(() => {
    if (!packageData?.batchDates?.length) return {}
    return packageData.batchDates.reduce((acc, batch) => {
      const date = new Date(batch.startDate)
      const monthYear = date.toLocaleString("default", { month: "long", year: "numeric" })
      if (!acc[monthYear]) {
        acc[monthYear] = []
      }
      acc[monthYear].push(batch)
      return acc
    }, {})
  }, [packageData])

  // Set initial active month
  useEffect(() => {
    if (Object.keys(batchesByMonth).length > 0) {
      setActiveMonth(Object.keys(batchesByMonth)[0])
    }
  }, [batchesByMonth])

  // Coupon handlers
  const handleCouponApplied = (couponData) => {
    setAppliedCoupon(couponData)
    setCouponDiscount(couponData.discount)
  }

  const handleCouponRemoved = () => {
    setAppliedCoupon(null)
    setCouponDiscount(0)
  }

  // Existing useEffects and functions remain the same...
  useEffect(() => {
    const fetchPackageData = async () => {
      if (!id) {
        setError("Invalid package ID")
        navigate("/packages")
        return
      }
      try {
        setLoading(true)
        setError(null)
        const cachedData = localStorage.getItem(`package_${id}`)
        if (cachedData) {
          const data = JSON.parse(cachedData)
          setPackageData({
            ...data,
            offerPrice: data.offerPrice || data.price,
            price: data.price || data.offerPrice,
            addons: data.addons || [],
            inclusions: data.inclusions || [],
            exclusions: data.exclusions || [],
          })
          setLoading(false)
          return
        }
        const response = await axios.get(`https://openbacken-production.up.railway.app/api/packages/${id}`)
        if (response.data?.success) {
          const data = response.data.data
          const processedData = {
            ...data,
            offerPrice: data.offerPrice || data.price,
            price: data.price || data.offerPrice,
            addons: data.addons || [],
            inclusions: data.inclusions || [],
            exclusions: data.exclusions || [],
          }
          localStorage.setItem(`package_${id}`, JSON.stringify(processedData))
          setPackageData(processedData)
        } else {
          throw new Error("Package not found")
        }
      } catch (err) {
        console.error("Error fetching package:", err)
        setError(err.message || "Failed to load package details")
        toast.error(err.message || "Failed to load package details")
      } finally {
        setLoading(false)
      }
    }

    if (location.state?.packageData) {
      const data = location.state.packageData
      const processedData = {
        ...data,
        offerPrice: data.offerPrice || data.price,
        price: data.price || data.offerPrice,
        addons: data.addons || [],
        inclusions: data.inclusions || [],
        exclusions: data.exclusions || [],
      }
      setPackageData(processedData)
      localStorage.setItem(`package_${id}`, JSON.stringify(processedData))
      setLoading(false)
    } else {
      fetchPackageData()
    }
  }, [id, navigate, location.state])

  useEffect(() => {
    const checkAuthAndProfile = async () => {
      try {
        setIsCheckingAuth(true)
        const userId = localStorage.getItem("userId")
        const token = localStorage.getItem("token")
        if (!userId || !token) {
          setIsCheckingAuth(false)
          if (packageData) {
            localStorage.setItem("pendingBookingPackage", JSON.stringify(packageData))
          }
          navigate("/login", {
            state: {
              from: `/booking/${id}`,
              packageData: packageData,
            },
          })
          return
        }
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`
        const cachedUserData = localStorage.getItem(`user_${userId}`)
        const cacheTimestamp = localStorage.getItem(`user_${userId}_timestamp`)
        const CACHE_DURATION = 60 * 60 * 1000
        if (cachedUserData && cacheTimestamp) {
          const isExpired = Date.now() - Number.parseInt(cacheTimestamp) > CACHE_DURATION
          if (!isExpired) {
            const userData = JSON.parse(cachedUserData)
            const isProfileComplete = !!(userData.name && userData.email && userData.phone && userData.location)
            if (!isProfileComplete) {
              setShowProfileModal(true)
            }
            setIsCheckingAuth(false)
            return
          }
        }
        const response = await axios.get(`https://openbacken-production.up.railway.app/api/customers/${userId}`)
        if (!response.data.success) {
          throw new Error("Failed to fetch user profile")
        }
        const userData = response.data.data
        localStorage.setItem(`user_${userId}`, JSON.stringify(userData))
        localStorage.setItem(`user_${userId}_timestamp`, Date.now().toString())
        const isProfileComplete = !!(userData.name && userData.email && userData.phone && userData.location)
        if (!isProfileComplete) {
          setShowProfileModal(true)
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        const userId = localStorage.getItem("userId")
        localStorage.removeItem("userId")
        localStorage.removeItem("token")
        if (userId) {
          localStorage.removeItem(`user_${userId}`)
          localStorage.removeItem(`user_${userId}_timestamp`)
        }
        if (packageData) {
          localStorage.setItem("pendingBookingPackage", JSON.stringify(packageData))
        }
        navigate("/login", {
          state: {
            from: `/booking/${id}`,
            packageData: packageData,
          },
        })
      } finally {
        setIsCheckingAuth(false)
      }
    }
    checkAuthAndProfile()
  }, [id, navigate, packageData])

  const handleAddonToggle = (addon) => {
    setSelectedAddons((prev) => {
      if (prev.includes(addon)) {
        return prev.filter((item) => item !== addon)
      }
      return [...prev, addon]
    })
  }

  const handleBatchSelect = (batch) => {
    if (batch.availableSeats <= 0) {
      toast.error("This batch is full. Please select another date.")
      return
    }
    setSelectedBatch(batch)
  }

  const handleBookingSubmit = async () => {
    if (!selectedBatch) {
      toast.error("Please select a batch date")
      return
    }
    if (!user) {
      toast.error("Please login to complete your booking")
      navigate("/login")
      return
    }
    if (!user.name || !user.email) {
      setShowProfileModal(true)
      return
    }
    if (selectedBatch.availableSeats < numberOfSeats) {
      toast.error(`Only ${selectedBatch.availableSeats} seats available in this batch`)
      return
    }

    setLoading(true)
    try {
      const orderOptions = {
        amount: Math.round((paymentType === "advance" ? advanceAmount : total) * 100),
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
        notes: {
          paymentType,
          packageName: packageData.name,
          packageId: packageData._id,
          customerId: user._id,
          participants: numberOfSeats,
          travelDate: selectedBatch.startDate,
          couponApplied: appliedCoupon?.code || null,
          couponDiscount: couponDiscount || 0,
        },
      }

      const orderResponse = await axios.post(
        "https://openbacken-production.up.railway.app/api/payments/create-order",
        orderOptions,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        },
      )

      if (!orderResponse.data?.success) {
        throw new Error(orderResponse.data.message || "Failed to create order")
      }

      const order = orderResponse.data.data

      const loadRazorpay = () => {
        return new Promise((resolve) => {
          if (window.Razorpay) return resolve(true)
          const script = document.createElement("script")
          script.src = "https://checkout.razorpay.com/v1/checkout.js"
          script.onload = () => resolve(true)
          script.onerror = () => resolve(false)
          document.body.appendChild(script)
        })
      }

      const razorpayLoaded = await loadRazorpay()
      if (!razorpayLoaded) throw new Error("Failed to load Razorpay payment gateway")

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Open Door Expeditions",
        description: `Booking for ${packageData.name}`,
        handler: async (response) => {
          setIsRazorpayOpen(false)
          setShowBookingLoader(true)
          try {
            const bookingData = {
              customer: user._id,
              package: packageData._id,
              travelDate: selectedBatch.startDate,
              amount: total,
              advance: paymentType === "advance" ? advanceAmount : total,
              participants: numberOfSeats,
              bookedBy: "Self",
              status: paymentType === "advance" ? "Pending" : "Confirmed",
              paymentStatus: "Paid",
              paymentId: response.razorpay_payment_id,
              paymentDetails: {
                orderId: response.razorpay_order_id,
                paymentDate: new Date(),
                paymentMethod: "Razorpay",
              },
              customerDetails: {
                fullName: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address || "",
                emergencyContact: user.emergencyContact || "",
                emergencyName: user.emergencyName || "",
                specialRequirements: "",
              },
              addons: selectedAddons.map((addon) => ({
                name: addon.name,
                price: addon.price,
                quantity: numberOfSeats,
                total: Number(addon.price) * numberOfSeats,
              })),
              couponApplied: appliedCoupon
                ? {
                    code: appliedCoupon.code,
                    discount: appliedCoupon.discount,
                    type: appliedCoupon.type,
                  }
                : null,
              couponDiscount: couponDiscount || 0,
            }

            const bookingResponse = await axios.post(
              `https://openbacken-production.up.railway.app/api/bookings/create`,
              bookingData,
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                  "Content-Type": "application/json",
                },
              },
            )

            if (!bookingResponse.data?.success) {
              throw new Error(bookingResponse.data.message || "Failed to create booking")
            }

            const bookingId = bookingResponse.data.bookingId || bookingResponse.data.data?.bookingId
            if (!bookingId) {
              throw new Error("No booking ID received from server")
            }

            const validationResponse = await axios.post(
              "https://openbacken-production.up.railway.app/api/payments/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                bookingId: bookingId,
              },
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                  "Content-Type": "application/json",
                },
              },
            )

            if (!validationResponse.data?.success) {
              throw new Error(validationResponse.data.message || "Payment verification failed")
            }

            if (paymentType === "advance") {
              toast.success(
                `Advance payment of ₹${advanceAmount.toLocaleString()} successful! Remaining amount: ₹${(total - advanceAmount).toLocaleString()}`,
              )
            } else {
              toast.success("Full payment successful! Your booking is confirmed.")
            }

            const invoiceUrl = bookingResponse.data.invoiceUrl
            const bookingDetails = bookingResponse.data.bookingDetails
            timeoutRef.current = setTimeout(() => {
              setShowBookingLoader(false)
              navigate("/profile", { state: { invoiceUrl, bookingDetails } })
            }, 1500)
          } catch (error) {
            setShowBookingLoader(false)
            setIsRazorpayOpen(false)
            setLoading(false)
            console.error("Payment verification error:", error)
            if (error.message?.includes("Booking created successfully")) {
              if (paymentType === "advance") {
                toast.success(
                  `Advance payment of ₹${advanceAmount.toLocaleString()} successful! Remaining amount: ₹${(total - advanceAmount).toLocaleString()}`,
                )
              } else {
                toast.success("Full payment successful! Your booking is confirmed.")
              }
              timeoutRef.current = setTimeout(() => {
                setShowBookingLoader(false)
                navigate("/profile")
              }, 1500)
            } else {
              toast.error(error.message || "Payment verification failed!")
              setLoading(false)
            }
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone,
        },
        theme: { color: "#0E2D33" },
        modal: {
          ondismiss: () => {
            setIsRazorpayOpen(false)
            setShowBookingLoader(true)
            setTimeout(() => {
              setShowBookingLoader(false)
              setLoading(false)
            }, 1000)
          },
          escape: true,
          backdropclose: false,
        },
      }

      setIsRazorpayOpen(true)
      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (error) {
      console.error("Booking error:", error)
      toast.error(error.message || "Failed to create booking. Please try again.")
      setLoading(false)
      setShowBookingLoader(false)
      setIsRazorpayOpen(false)
    }
  }

  const handleProfileComplete = (updatedUser) => {
    if (updatedUser) {
      localStorage.setItem(`user_${updatedUser._id}`, JSON.stringify(updatedUser))
      localStorage.setItem(`user_${updatedUser._id}_timestamp`, Date.now().toString())
    }
    setShowProfileModal(false)
    setLoading(false)
    setIsCheckingAuth(false)
    if (selectedBatch) {
      setShowBookingModal(true)
    }
  }

  const isProfileComplete = user && user.name && user.email && user.phone && user.location

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  useEffect(() => {
    if (isRazorpayOpen) {
      document.body.classList.add("razorpay-blur")
    } else {
      document.body.classList.remove("razorpay-blur")
    }
    return () => document.body.classList.remove("razorpay-blur")
  }, [isRazorpayOpen])

  useEffect(() => {
    if (showBookingLoader && typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
    }
  }, [showBookingLoader])

  if (showBookingLoader) {
    return (
      <>
        <div className="fixed inset-0 z-[9998] bg-gradient-to-br from-orange-50 to-white backdrop-blur-[6px]" />
        <div className="fixed inset-0 flex flex-col items-center justify-center z-[9999] px-4">
          <div className="text-center max-w-md">
            <Lottie animationData={bookingLoader} style={{ width: 320, height: 320 }} loop autoplay />
            <div className="mt-6 space-y-4">
              <h2 className="text-2xl font-bold text-gray-800 animate-pulse">🎉 Payment Successful!</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                  <span className="text-sm font-medium">Creating your booking...</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <div
                    className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <span className="text-sm font-medium">Processing payment details...</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <div
                    className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                  <span className="text-sm font-medium">Generating booking confirmation...</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <div
                    className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.6s" }}
                  ></div>
                  <span className="text-sm font-medium">Preparing your travel documents...</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-gradient-to-r from-orange-100 to-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-700 font-medium">🚀 Redirecting you to your profile in a moment...</p>
                <p className="text-xs text-gray-600 mt-1">You'll find all your booking details there!</p>
              </div>
              <div className="mt-6 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full animate-pulse"
                  style={{ width: "85%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#0E2D33]/20 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-[#0E2D33] rounded-full animate-spin"></div>
          </div>
          <p className="text-[#0E2D33] font-medium">Checking authentication...</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#0E2D33]/20 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-[#0E2D33] rounded-full animate-spin"></div>
          </div>
          <p className="text-[#0E2D33] font-medium">Loading booking details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center space-y-6 max-w-md mx-auto px-6">
          <div className="w-24 h-24 mx-auto bg-red-100 rounded-full flex items-center justify-center">
            <FiX className="w-12 h-12 text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
            <p className="text-gray-600">{error}</p>
          </div>
          <button
            onClick={() => navigate("/packages")}
            className="inline-flex items-center px-6 py-3 bg-[#0E2D33] text-white rounded-xl hover:bg-[#FF8744] transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <FiChevronLeft className="w-4 h-4 mr-2" />
            Back to Adventures
          </button>
        </div>
      </div>
    )
  }

  if (!packageData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center space-y-6 max-w-md mx-auto px-6">
          <div className="w-24 h-24 mx-auto bg-red-100 rounded-full flex items-center justify-center">
            <FiX className="w-12 h-12 text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Package not found</h2>
            <p className="text-gray-600">The adventure you're looking for doesn't exist or has been removed.</p>
          </div>
          <button
            onClick={() => navigate("/packages")}
            className="inline-flex items-center px-6 py-3 bg-[#0E2D33] text-white rounded-xl hover:bg-[#FF8744] transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <FiChevronLeft className="w-4 h-4 mr-2" />
            Back to Adventures
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 ${isRazorpayOpen ? "blur-sm pointer-events-none select-none" : ""}`}
    >
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-white/80 mb-6">
            <button onClick={() => navigate("/")} className="hover:text-white transition-colors">
              Home
            </button>
            <FiChevronRight className="w-4 h-4" />
            <button onClick={() => navigate("/packages")} className="hover:text-white transition-colors">
              Adventures
            </button>
            <FiChevronRight className="w-4 h-4" />
            <span className="text-white font-medium">Book Adventure</span>
          </nav>

          {/* Hero Content */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-[#FF8744] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <FaCheckCircle className="w-4 h-4" />
              Secure Booking
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{packageData?.name}</h1>
            <div className="flex flex-wrap items-center gap-6 text-lg">
              <div className="flex items-center gap-2">
                <FiMapPin className="w-5 h-5 text-[#FF8744]" />
                <span>{packageData?.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiStar className="w-5 h-5 text-yellow-400 fill-current" />
                <span>4.8 (127 reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <FiClock className="w-5 h-5 text-[#FF8744]" />
                <span>{packageData?.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Package Overview */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-100">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0E2D33] rounded-lg flex items-center justify-center">
                  <FiInfo className="w-5 h-5 text-white" />
                </div>
                Adventure Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="w-12 h-12 bg-[#0E2D33] rounded-lg flex items-center justify-center">
                    <FiMapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm">Location</p>
                    <p className="font-semibold text-slate-900">{packageData?.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="w-12 h-12 bg-[#FF8744] rounded-lg flex items-center justify-center">
                    <FiCalendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm">Duration</p>
                    <p className="font-semibold text-slate-900">{packageData?.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="w-12 h-12 bg-[#0E2D33] rounded-lg flex items-center justify-center">
                    <FiUsers className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm">Max Participants</p>
                    <p className="font-semibold text-slate-900">{packageData?.maxParticipants || 20} People</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="w-12 h-12 bg-[#FF8744] rounded-lg flex items-center justify-center">
                    <FaMountain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm">Grade</p>
                    <p className="font-semibold text-slate-900">
                      {packageData?.trekInfo?.find((info) => info.title === "Grade")?.value || "Easy to Moderate"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Select Batch */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-100">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0E2D33] rounded-lg flex items-center justify-center">
                  <FaCalendarAlt className="w-5 h-5 text-white" />
                </div>
                Select Your Adventure Date
              </h2>
              {Object.keys(batchesByMonth).length > 0 ? (
                <div>
                  {/* Month Tabs */}
                  <div className="flex overflow-x-auto mb-6 -mx-1 pb-2 scrollbar-hide">
                    {Object.keys(batchesByMonth).map((month) => (
                      <button
                        key={month}
                        onClick={() => setActiveMonth(month)}
                        className={`px-4 md:px-6 py-3 mx-1 rounded-xl whitespace-nowrap font-semibold transition-all duration-300 text-sm md:text-base ${
                          activeMonth === month
                            ? "bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 text-white shadow-lg"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {month}
                      </button>
                    ))}
                  </div>
                  {/* Batch Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {batchesByMonth[activeMonth]?.map((batch) => (
                      <div
                        key={batch._id}
                        className={`relative p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer group ${
                          selectedBatch?._id === batch._id
                            ? "border-[#0E2D33] bg-gradient-to-r from-[#0E2D33]/5 to-[#0E2D33]/10 shadow-lg"
                            : batch.availability
                              ? "border-slate-200 hover:border-[#0E2D33] hover:shadow-md"
                              : "border-slate-200 bg-slate-50 cursor-not-allowed opacity-60"
                        }`}
                        onClick={() => batch.availability && handleBatchSelect(batch)}
                      >
                        <div className="flex items-start gap-4">
                          <input
                            type="radio"
                            name="batch"
                            checked={selectedBatch?._id === batch._id}
                            onChange={() => batch.availability && handleBatchSelect(batch)}
                            className="w-5 h-5 accent-[#0E2D33] mt-1"
                            disabled={!batch.availability}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div className="text-lg font-bold text-slate-900">{formatDate(batch.startDate)}</div>
                              {batch.availability ? (
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                  Available
                                </span>
                              ) : (
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                                  Full
                                </span>
                              )}
                            </div>
                            <div className="text-sm text-slate-600 mb-3">to {formatDate(batch.endDate)}</div>
                            {batch.price && batch.price !== (packageData?.offerPrice || packageData?.originalPrice) && (
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF8744]/10 text-[#FF8744] rounded-full text-sm font-semibold">
                                <FiStar className="w-4 h-4" />
                                Special Price: {formatPrice(batch.price)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCalendarAlt className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">No Batches Available</h3>
                  <p className="text-slate-600">Please check back later or contact us for custom dates.</p>
                </div>
              )}
            </div>

            {/* Additional Services */}
            {packageData?.additionalServices?.length > 0 && (
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-100">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#FF8744] rounded-lg flex items-center justify-center">
                    <FaPlus className="w-5 h-5 text-white" />
                  </div>
                  Additional Services
                </h2>
                <div className="space-y-4">
                  {packageData.additionalServices.map((service) => (
                    <div
                      key={service._id}
                      className="flex items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200 hover:border-[#0E2D33] transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-4">
                        <input
                          type="checkbox"
                          className="w-5 h-5 accent-[#0E2D33] rounded"
                          onChange={() => handleAddonToggle(service)}
                          checked={selectedAddons.some((addon) => addon._id === service._id)}
                        />
                        <div>
                          <p className="font-semibold text-slate-900 text-lg">{service.name}</p>
                          <p className="text-sm text-slate-600">{service.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-bold text-[#0E2D33]">₹{service.price}</span>
                        <p className="text-sm text-slate-600">per person</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden sticky top-6">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 p-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <FiShield className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold">Booking Summary</h2>
                </div>
                <p className="text-white/80">Secure your adventure today</p>
              </div>

              <div className="p-6 space-y-6">
                {/* Number of Seats */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <FiUsers className="w-5 h-5 text-[#0E2D33]" />
                    Number of Adventurers
                  </h3>
                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <button
                      onClick={() => setNumberOfSeats(Math.max(1, numberOfSeats - 1))}
                      className="w-12 h-12 rounded-full bg-[#0E2D33] text-white flex items-center justify-center hover:bg-[#FF8744] transition-all duration-300 shadow-lg"
                    >
                      <FaMinus className="w-4 h-4" />
                    </button>
                    <div className="text-center">
                      <span className="text-2xl font-bold text-slate-900">{numberOfSeats}</span>
                      <p className="text-sm text-slate-600">{numberOfSeats === 1 ? "Person" : "People"}</p>
                    </div>
                    <button
                      onClick={() => setNumberOfSeats(numberOfSeats + 1)}
                      className="w-12 h-12 rounded-full bg-[#0E2D33] text-white flex items-center justify-center hover:bg-[#FF8744] transition-all duration-300 shadow-lg"
                    >
                      <FaPlus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Coupon Section */}
                <div>
                  <CouponSection
                    packageId={packageData?._id}
                    packagePrice={(() => {
                      let pricePerSeat = parsePrice(packageData?.offerPrice) || parsePrice(packageData?.originalPrice)
                      if (
                        selectedBatch &&
                        selectedBatch.price !== undefined &&
                        !isNaN(parsePrice(selectedBatch.price)) &&
                        parsePrice(selectedBatch.price) > 0
                      ) {
                        pricePerSeat = parsePrice(selectedBatch.price)
                      }
                      return pricePerSeat
                    })()}
                    numberOfSeats={numberOfSeats}
                    totalAmount={subtotal}
                    paymentType={paymentType}
                    onCouponApplied={handleCouponApplied}
                    onCouponRemoved={handleCouponRemoved}
                    appliedCoupon={appliedCoupon}
                  />
                </div>

                {/* Payment Type */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Payment Option</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setPaymentType("advance")}
                      className={`p-4 rounded-xl text-center transition-all duration-300 border-2 ${
                        paymentType === "advance"
                          ? "bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 text-white border-[#0E2D33] shadow-lg"
                          : "bg-white text-slate-700 border-slate-200 hover:border-[#0E2D33]"
                      }`}
                    >
                      <div className="font-semibold text-sm md:text-base">Advance Payment</div>
                      <div className="text-xs md:text-sm opacity-80">{formatPrice(advanceAmount)}</div>
                    </button>
                    <button
                      onClick={() => setPaymentType("full")}
                      className={`p-4 rounded-xl text-center transition-all duration-300 border-2 ${
                        paymentType === "full"
                          ? "bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 text-white border-[#0E2D33] shadow-lg"
                          : "bg-white text-slate-700 border-slate-200 hover:border-[#0E2D33]"
                      }`}
                    >
                      <div className="font-semibold text-sm md:text-base">Full Payment</div>
                      <div className="text-xs md:text-sm opacity-80">{formatPrice(total)}</div>
                    </button>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Price Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">
                        Base Price ({numberOfSeats} {numberOfSeats === 1 ? "person" : "people"})
                      </span>
                      <span className="font-semibold text-slate-900">
                        <Price amountINR={(() => {
                          let pricePerSeat =
                            parsePrice(packageData?.offerPrice) || parsePrice(packageData?.originalPrice)
                          if (
                            selectedBatch &&
                            selectedBatch.price !== undefined &&
                            !isNaN(parsePrice(selectedBatch.price)) &&
                            parsePrice(selectedBatch.price) > 0
                          ) {
                            pricePerSeat = parsePrice(selectedBatch.price)
                          }
                          return pricePerSeat * numberOfSeats;
                        })()} />
                      </span>
                    </div>
                    {selectedAddons.length > 0 && (
                      <>
                        <div className="text-slate-600 text-sm font-medium border-t pt-3">Selected Add-ons:</div>
                        {selectedAddons.map((addon) => (
                          <div key={addon._id} className="flex justify-between items-center pl-4">
                            <span className="text-sm text-slate-600">
                              {addon.name} ({numberOfSeats} {numberOfSeats === 1 ? "person" : "people"})
                            </span>
                            <span className="text-sm font-semibold text-slate-900">
                              <Price amountINR={Number(addon.price) * numberOfSeats} />
                            </span>
                          </div>
                        ))}
                      </>
                    )}
                    {appliedCoupon && (
                      <div className="flex justify-between items-center text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                        <span className="font-medium">Coupon Discount ({appliedCoupon.code})</span>
                        <span className="font-bold">-{formatPrice(couponDiscount)}</span>
                      </div>
                    )}
                    <div className="border-t pt-3 mt-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-lg font-semibold text-slate-900">Total Amount</span>
                        <span className="text-lg font-bold text-slate-900"><Price amountINR={total} /></span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-[#0E2D33]">Payable Now</span>
                        <span className="text-xl font-bold text-[#0E2D33]">
                          <Price amountINR={paymentType === "advance" ? advanceAmount : total} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Book Now Button */}
                <button
                  onClick={handleBookingSubmit}
                  disabled={!selectedBatch || loading || !isProfileComplete}
                  className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                    !selectedBatch || loading || !isProfileComplete
                      ? "bg-slate-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 hover:from-[#FF8744] hover:to-[#FF8744]/90 shadow-lg hover:shadow-xl transform hover:scale-105"
                  }`}
                >
                  {loading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white mr-3"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    <>
                      <FaCheckCircle className="w-5 h-5" />
                      <span>Secure Your Adventure</span>
                      <span>•</span>
                      <span><Price amountINR={paymentType === "advance" ? advanceAmount : total} /></span>
                    </>
                  )}
                </button>

                {/* Security Note */}
                <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200">
                  <FiShield className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-semibold text-green-800">100% Secure Payment</p>
                    <p className="text-green-600">SSL encrypted & PCI compliant</p>
                  </div>
                </div>

                {!isProfileComplete && (
                  <div className="text-sm text-red-600 text-center bg-red-50 p-4 rounded-xl border border-red-200">
                    <FiInfo className="w-4 h-4 inline mr-2" />
                    Please complete your profile to continue booking.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-4 shadow-2xl z-50 lg:hidden border-t border-slate-200">
        <div className="flex justify-between items-center">
          <div className="text-left">
            <p className="text-xs text-slate-500 font-medium">Total Price</p>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-900"><Price amountINR={total} /></span>
              {appliedCoupon && (
                <span className="text-sm text-green-600 font-semibold">-{formatPrice(couponDiscount)} saved</span>
              )}
            </div>
            <p className="text-xs text-[#0E2D33] font-semibold">
              Pay <Price amountINR={paymentType === "advance" ? advanceAmount : total} /> now
            </p>
          </div>
          <button
            onClick={handleBookingSubmit}
            disabled={!selectedBatch || loading || !isProfileComplete}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg ${
              !selectedBatch || loading || !isProfileComplete
                ? "bg-slate-400 text-white cursor-not-allowed"
                : "bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 text-white hover:from-[#FF8744] hover:to-[#FF8744]/90"
            }`}
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                Processing...
              </div>
            ) : (
              "Book Now"
            )}
          </button>
        </div>
      </div>

      {/* Modals */}
      {showProfileModal && (
        <ProfileCompletionModal
          isOpen={true}
          onClose={() => {}}
          onComplete={handleProfileComplete}
          redirectUrl={`/booking/${id}`}
        />
      )}

      {showComingSoonModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowComingSoonModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-700 p-2"
            >
              <FiX className="w-5 h-5" />
            </button>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0E2D33]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaShoppingCart className="h-10 w-10 text-[#0E2D33]" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Payment Gateway Coming Soon!</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We're working hard to bring you the payment feature. Stay tuned for updates!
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

// Add global style for blur effect
if (typeof window !== "undefined") {
  const style = document.createElement("style")
  style.innerHTML = `.razorpay-blur #root { filter: blur(6px) grayscale(0.1); pointer-events: none; user-select: none; }`
  document.head.appendChild(style)
}

export default BookingPage
