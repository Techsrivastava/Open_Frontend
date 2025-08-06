"use client"

import { useState, useEffect } from "react"
import {
  FiEdit2,
  FiPhone,
  FiMail,
  FiCamera,
  FiClock,
  FiHeart,
  FiCreditCard,
  FiFileText,
  FiSave,
  FiX,
  FiUser,
  FiLogOut,
  FiCheck,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiStar,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi"
import { useParams, useSearchParams, useLocation } from "react-router-dom"
import { toast } from "react-toastify"
import api from "../../config/axios"
import { useAuth } from "../../context/AuthContext.jsx"
import { Link } from "react-router-dom"

const UserProfile = () => {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const { user: authUser, logout, updateUser, loading: authLoading } = useAuth()
  const [activeTab, setActiveTab] = useState("trips")
  const [isEditing, setIsEditing] = useState(searchParams.get("edit") === "true")
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [trips, setTrips] = useState([])
  const [payments, setPayments] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
  })
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [avatarFile, setAvatarFile] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const tripsPerPage = 6
  const location = useLocation()

  const { invoiceUrl, bookingDetails } = location.state || {}
  const [showInvoiceModal, setShowInvoiceModal] = useState(!!invoiceUrl)
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [showWelcomeCelebration, setShowWelcomeCelebration] = useState(false)

  useEffect(() => {
    if (!authLoading && authUser) {
      fetchUserProfile()
    }
    const isNewUser = location.state?.isNewUser || localStorage.getItem("isNewUser") === "true"
    if (isNewUser) {
      setShowWelcomeCelebration(true)
      localStorage.removeItem("isNewUser")
      setTimeout(() => {
        setShowWelcomeCelebration(false)
      }, 8000)
    }
  }, [id, authLoading, authUser])

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        location: user.location || "",
      })
      setAvatarPreview(user.avatar || null)
      setAvatarFile(null)
    }
    setIsEditing(false)
  }, [user])

  const showToast = (type, message) => {
    toast[type](message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      style: {
        backgroundColor: type === "success" ? "#10B981" : "#EF4444",
        color: "white",
      },
    })
  }

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      if (!authUser || !authUser._id) {
        console.log("No authenticated user found")
        return
      }

      const response = await api.get(`/api/customers/${authUser._id}`)
      if (response.data.success) {
        const fetchedUser = response.data.data
        setUser(fetchedUser)
        setFormData({
          name: fetchedUser.name || "",
          email: fetchedUser.email || "",
          phone: fetchedUser.phone || "",
          location: fetchedUser.location || "",
        })
        setAvatarPreview(fetchedUser.avatar || null)
        setAvatarFile(null)

        try {
          const tripsResponse = await api.get(`/api/bookings/customer/${authUser._id}/`)
          if (tripsResponse.data.success) {
            setTrips(tripsResponse.data.data || [])
          }
        } catch (error) {
          console.error("Error fetching trips:", error)
          setTrips([])
        }

        try {
          const paymentsResponse = await api.get(`/api/customers/${authUser._id}/payments`)
          if (paymentsResponse.data.success) {
            setPayments(paymentsResponse.data.data || [])
          }
        } catch (error) {
          console.error("Error fetching payments:", error)
          setPayments([])
        }

        try {
          const wishlistResponse = await api.get(`/api/customers/${authUser._id}/wishlist`)
          if (wishlistResponse.data.success) {
            setWishlist(wishlistResponse.data.data || [])
          }
        } catch (error) {
          console.error("Error fetching wishlist:", error)
          setWishlist([])
        }
      } else {
        throw new Error(response.data.message || "Failed to fetch user profile")
      }
    } catch (error) {
      console.error("Fetch Profile Error:", error)
      if (error.response?.status === 401) {
        showToast("error", "Session expired. Please login again.")
        logout()
      } else if (error.response?.status === 404) {
        showToast("error", "User profile not found. Please contact support.")
      } else if (error.response?.status >= 500) {
        showToast("error", "Server error. Please try again later.")
      } else {
        showToast("error", error.response?.data?.message || "Failed to load profile data. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleCancelEdit = () => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        location: user.location || "",
      })
      setAvatarPreview(user.avatar || null)
      setAvatarFile(null)
    }
    setIsEditing(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]
      if (!validTypes.includes(file.type)) {
        showToast("error", "Please select a valid image file (JPEG, PNG, GIF, or WebP)")
        return
      }

      const maxSize = 5 * 1024 * 1024
      if (file.size > maxSize) {
        showToast("error", "File size must be less than 5MB")
        return
      }

      setAvatarFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result)
      }
      reader.readAsDataURL(file)
    } else {
      setAvatarFile(null)
      setAvatarPreview(user?.avatar || null)
    }
  }

  const handleSubmit = async (e) => {
    if (e) e.preventDefault()
    try {
      setLoading(true)
      if (!authUser || !authUser._id) {
        showToast("error", "User not authenticated. Please login again.")
        return
      }

      const updateData = new FormData()
      updateData.append("name", formData.name.trim())
      updateData.append("email", formData.email.trim())
      updateData.append("phone", formData.phone.trim())
      updateData.append("location", formData.location.trim())

      if (avatarFile) {
        updateData.append("avatar", avatarFile, avatarFile.name)
      }

      const response = await api.put(`/api/customers/profile/${authUser._id}`, updateData)
      if (response.data.success) {
        const updatedUser = response.data.data
        setUser(updatedUser)
        await updateUser(updatedUser)
        setShowSuccessPopup(true)
        setIsEditing(false)
        setTimeout(() => setShowSuccessPopup(false), 3000)
        setFormData({
          name: updatedUser.name || "",
          email: updatedUser.email || "",
          phone: updatedUser.phone || "",
          location: updatedUser.location || "",
        })
        setAvatarPreview(updatedUser.avatar || null)
        setAvatarFile(null)
        showToast("success", "Profile updated successfully!")
      } else {
        throw new Error(response.data.message || "Failed to update profile")
      }
    } catch (error) {
      console.error("Update Profile Error:", error)
      if (error.response?.status === 401) {
        showToast("error", "Session expired. Please login again.")
        logout()
      } else {
        showToast("error", error.response?.data?.message || "Failed to update profile. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveFromWishlist = async (itemId) => {
    try {
      if (!authUser || !authUser._id) {
        showToast("error", "User not authenticated. Please login again.")
        return
      }
      const response = await api.delete(`/api/customers/${authUser._id}/wishlist/${itemId}`)
      if (response.data.success) {
        setWishlist((prev) => prev.filter((item) => item.id !== itemId))
        showToast("success", "Item removed from wishlist successfully!")
      }
    } catch (error) {
      showToast("error", "Failed to remove item from wishlist. Please try again.")
    }
  }

  const handleViewInvoice = async (invoiceId) => {
    try {
      if (!authUser || !authUser._id) {
        showToast("error", "User not authenticated. Please login again.")
        return
      }
      const response = await api.get(`/api/customers/${authUser._id}/invoices/${invoiceId}`, {
        responseType: "blob",
      })
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `invoice-${invoiceId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      showToast("success", "Invoice downloaded successfully!")
    } catch (error) {
      showToast("error", "Failed to download invoice. Please try again.")
    }
  }

  const handleLogout = () => {
    logout()
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatPrice = (price) => {
    if (!price) return "N/A"
    if (typeof price === "number") {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(price)
    }
    return price
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-green-50 text-green-700 border-green-200"
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200"
      case "cancelled":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#0E2D33] mx-auto mb-4"></div>
          <h3 className="text-lg font-medium text-gray-700">Loading your profile...</h3>
          <p className="text-sm text-gray-500 mt-2">Please wait while we fetch your information</p>
        </div>
      </div>
    )
  }

  if (!authUser && !authLoading) {
    logout()
    return null
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiUser className="text-red-500 text-3xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h2>
          <p className="text-gray-600 mb-6">
            We couldn't load your profile information. Please try again later or contact support.
          </p>
          <div className="space-y-3">
            <button
              onClick={fetchUserProfile}
              className="w-full bg-[#0E2D33] text-white py-3 px-4 rounded-lg hover:bg-[#FF8744] transition-colors"
            >
              Try Again
            </button>
            <Link
              to="/contact"
              className="block w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed top-4 right-4 z-[9999] flex items-center p-4 mb-4 bg-green-100 border border-green-200 rounded-lg shadow-xl animate-slideIn">
          <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 text-green-500 bg-green-100 rounded-lg">
            <FiCheck className="w-5 h-5" />
          </div>
          <div className="ml-3 text-sm font-normal text-green-700">Profile updated successfully!</div>
          <button
            type="button"
            className="ml-auto -mx-1.5 -my-1.5 bg-green-100 text-green-500 rounded-lg focus:ring-2 focus:ring-green-400 p-1.5 hover:bg-green-200 inline-flex items-center justify-center h-8 w-8"
            onClick={() => setShowSuccessPopup(false)}
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Welcome Celebration */}
      {showWelcomeCelebration && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all animate-fadeIn">
            <div className="text-center">
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#0E2D33] to-[#FF8744] rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <span className="text-3xl">🎉</span>
                </div>
                <div className="flex justify-center space-x-1">
                  {["🎊", "🌟", "✨", "🎊"].map((emoji, index) => (
                    <span
                      key={index}
                      className="text-2xl animate-bounce"
                      style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                    >
                      {emoji}
                    </span>
                  ))}
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Welcome to the Adventure!</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Congratulations! You've successfully joined our community of explorers. Your journey with Open Door
                Expeditions begins now!
              </p>
              <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-4 mb-6 border border-orange-200">
                <h3 className="font-semibold text-gray-800 mb-2">🚀 What's Next?</h3>
                <div className="text-sm text-gray-700 space-y-1">
                  {["Explore amazing destinations", "Book your first adventure", "Connect with fellow travelers"].map(
                    (item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-[#0E2D33] rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
              <button
                onClick={() => setShowWelcomeCelebration(false)}
                className="w-full bg-[#0E2D33] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#FF8744] transition-colors"
              >
                🚀 Start Exploring!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative">
        {/* Cover Photo */}
        <div
          className="h-64 md:h-80 bg-cover bg-center relative"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(14, 45, 51, 0.8), rgba(255, 135, 68, 0.6)), url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        </div>

        {/* Profile Section */}
        <div className="relative -mt-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
                {/* Profile Picture */}
                <div className="relative">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={avatarPreview || user.avatar || "/placeholder.svg?height=160&width=160&query=user avatar"}
                      alt={user.name || "User"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {isEditing && (
                    <label className="absolute bottom-2 right-2 bg-[#0E2D33] p-3 rounded-full text-white hover:bg-[#FF8744] transition cursor-pointer shadow-lg">
                      <FiCamera size={16} />
                      <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                    </label>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {user.name || "Welcome, Explorer!"}
                  </h1>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-600 mb-4">
                    {user.location && (
                      <div className="flex items-center gap-1">
                        <FiMapPin size={16} />
                        <span>{user.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <FiCalendar size={16} />
                      <span>Joined {formatDate(user.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiAward size={16} />
                      <span className="text-[#FF8744] font-medium">Explorer</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-center md:justify-start gap-6 mb-4">
                    <div className="text-center">
                      <div className="text-xl font-bold text-[#0E2D33]">{trips.length}</div>
                      <div className="text-sm text-gray-600">Adventures</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-[#0E2D33]">{wishlist.length}</div>
                      <div className="text-sm text-gray-600">Wishlist</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-[#0E2D33]">4.8</div>
                      <div className="text-sm text-gray-600 flex items-center gap-1">
                        <FiStar size={12} className="text-yellow-400 fill-current" />
                        Rating
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleCancelEdit}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <FiX className="inline mr-2" size={16} />
                        Cancel
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="px-4 py-2 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition-colors disabled:opacity-50"
                      >
                        {loading ? (
                          <div className="flex items-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                            Saving...
                          </div>
                        ) : (
                          <>
                            <FiSave className="inline mr-2" size={16} />
                            Save
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleEdit}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <FiEdit2 className="inline mr-2" size={16} />
                        Edit Profile
                      </button>
                      <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        <FiLogOut className="inline mr-2" size={16} />
                        Logout
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                    <FiMail className="text-gray-600" size={16} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="font-medium text-gray-900">{user.email || "Not provided"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                    <FiPhone className="text-gray-600" size={16} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Phone</div>
                    <div className="font-medium text-gray-900">{user.phone || "Not provided"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                    <FiMapPin className="text-gray-600" size={16} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Location</div>
                    <div className="font-medium text-gray-900">{user.location || "Not provided"}</div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Adventures</span>
                    <span className="font-semibold text-[#0E2D33]">{trips.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Wishlist Items</span>
                    <span className="font-semibold text-[#0E2D33]">{wishlist.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Member Since</span>
                    <span className="font-semibold text-[#0E2D33]">
                      {new Date(user.createdAt).getFullYear() || "2024"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Tabs */}
              <div className="border-b border-gray-100">
                <div className="flex overflow-x-auto scrollbar-hide">
                  {[
                    { id: "trips", label: "My Adventures", icon: FiClock, count: trips.length },
                    { id: "wishlist", label: "Wishlist", icon: FiHeart, count: wishlist.length },
                    { id: "payments", label: "Payments", icon: FiCreditCard, count: 0 },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-all duration-300 whitespace-nowrap ${
                        activeTab === tab.id
                          ? "border-[#0E2D33] text-[#0E2D33] bg-[#0E2D33]/5"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                      }`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <tab.icon size={18} />
                      <span className="font-medium">{tab.label}</span>
                      {tab.count > 0 && (
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{tab.count}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === "trips" && (
                  <div>
                    {trips && trips.length > 0 ? (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                          {trips.slice((currentPage - 1) * tripsPerPage, currentPage * tripsPerPage).map((trip) => (
                            <div
                              key={trip._id || trip.id}
                              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
                              onClick={() => {
                                setSelectedBooking(trip)
                                setShowBookingModal(true)
                              }}
                            >
                              <div className="relative overflow-hidden">
                                <img
                                  src={
                                    trip.package?.images?.cardImage ||
                                    "/placeholder.svg?height=200&width=300&query=adventure trip" ||
                                    "/placeholder.svg"
                                  }
                                  alt={trip.package?.name || "Trip"}
                                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute top-3 right-3">
                                  <span
                                    className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                                      trip.status,
                                    )}`}
                                  >
                                    {trip.status}
                                  </span>
                                </div>
                              </div>
                              <div className="p-4">
                                <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-[#0E2D33] transition-colors">
                                  {trip.package?.name || "Adventure Package"}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                                  <FiCalendar size={14} />
                                  <span>{formatDate(trip.travelDate)}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                                  <FiUsers size={14} />
                                  <span>{trip.participants} participants</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-lg font-bold text-[#0E2D33]">{formatPrice(trip.amount)}</span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleViewInvoice(trip.bookingId)
                                    }}
                                    className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0E2D33] transition-colors"
                                  >
                                    <FiFileText size={14} />
                                    Invoice
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Pagination */}
                        {trips.length > tripsPerPage && (
                          <div className="flex justify-center mt-8">
                            <nav className="flex items-center gap-2">
                              <button
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Previous
                              </button>
                              {[...Array(Math.ceil(trips.length / tripsPerPage))].map((_, index) => (
                                <button
                                  key={index}
                                  onClick={() => setCurrentPage(index + 1)}
                                  className={`w-10 h-10 text-sm rounded-lg ${
                                    currentPage === index + 1
                                      ? "bg-[#0E2D33] text-white"
                                      : "border border-gray-300 hover:bg-gray-50"
                                  }`}
                                >
                                  {index + 1}
                                </button>
                              ))}
                              <button
                                onClick={() =>
                                  setCurrentPage((prev) => Math.min(prev + 1, Math.ceil(trips.length / tripsPerPage)))
                                }
                                disabled={currentPage === Math.ceil(trips.length / tripsPerPage)}
                                className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Next
                              </button>
                            </nav>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <FiClock className="text-gray-400" size={32} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No adventures yet</h3>
                        <p className="text-gray-600 mb-6">Start your journey by booking your first adventure!</p>
                        <Link
                          to="/packages"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition-colors"
                        >
                          <FiTrendingUp size={16} />
                          Explore Adventures
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "wishlist" && (
                  <div>
                    {wishlist && wishlist.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {wishlist.map((item) => (
                          <div
                            key={item.id}
                            className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
                          >
                            <div className="relative overflow-hidden">
                              <img
                                src={item.image || "/placeholder.svg?height=200&width=300&query=wishlist item"}
                                alt={item.title}
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <button
                                onClick={() => handleRemoveFromWishlist(item.id)}
                                className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-red-500 hover:bg-white hover:text-red-600 transition-colors"
                              >
                                <FiHeart size={16} className="fill-current" />
                              </button>
                            </div>
                            <div className="p-4">
                              <h3 className="font-semibold text-lg text-gray-900 mb-2">{item.title}</h3>
                              <p className="text-lg font-bold text-[#0E2D33]">{item.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <FiHeart className="text-gray-400" size={32} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
                        <p className="text-gray-600 mb-6">Save your favorite destinations and adventures here!</p>
                        <Link
                          to="/packages"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition-colors"
                        >
                          <FiHeart size={16} />
                          Browse Adventures
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "payments" && (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#0E2D33]/10 to-[#FF8744]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FiCreditCard className="text-[#0E2D33]" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Payment Gateway Coming Soon!</h3>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      We're working on integrating secure payment gateways to make your booking experience even better.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                      {["Secure payment processing", "Multiple payment options", "Instant payment confirmation"].map(
                        (feature, index) => (
                          <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                            <div className="w-2 h-2 bg-[#0E2D33] rounded-full"></div>
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Booking Details</h2>
              <button
                onClick={() => setShowBookingModal(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Booking ID:</span>
                      <span className="font-medium">{selectedBooking.bookingId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Package:</span>
                      <span className="font-medium">{selectedBooking.package?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium">{selectedBooking.package?.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Travel Date:</span>
                      <span className="font-medium">
                        {selectedBooking.travelDate ? formatDate(selectedBooking.travelDate) : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Participants:</span>
                      <span className="font-medium">{selectedBooking.participants}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedBooking.status)}`}
                      >
                        {selectedBooking.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-8">Payment Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status:</span>
                      <span className="font-medium">{selectedBooking.paymentStatus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Amount:</span>
                      <span className="font-medium">{formatPrice(selectedBooking.amount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Advance Paid:</span>
                      <span className="font-medium">{formatPrice(selectedBooking.advance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-medium">{selectedBooking.paymentDetails?.paymentMethod}</span>
                    </div>
                  </div>

                  {selectedBooking.addons && selectedBooking.addons.length > 0 && (
                    <>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-8">Add-ons</h3>
                      <div className="space-y-2">
                        {selectedBooking.addons.map((addon) => (
                          <div key={addon._id} className="flex justify-between text-sm">
                            <span className="text-gray-600">
                              {addon.name} (x{addon.quantity})
                            </span>
                            <span className="font-medium">₹{addon.total}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Invoice</h3>
                  {selectedBooking.invoiceUrl ? (
                    <iframe
                      src={selectedBooking.invoiceUrl}
                      width="100%"
                      height="400px"
                      title="Invoice PDF"
                      className="rounded-lg border border-gray-200"
                    />
                  ) : (
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <FiFileText className="text-gray-400 mx-auto mb-2" size={32} />
                        <p className="text-gray-500">No invoice available</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <FiEdit2 size={20} />
                Edit Profile
              </h2>
              <button
                onClick={handleCancelEdit}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Profile Picture</label>
                <div className="flex items-center gap-4">
                  <img
                    src={avatarPreview || user.avatar || "/placeholder.svg?height=64&width=64&query=user avatar"}
                    alt="Avatar Preview"
                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                      Saving...
                    </div>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserProfile
