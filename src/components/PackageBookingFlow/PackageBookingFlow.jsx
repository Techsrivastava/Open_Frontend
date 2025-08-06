"use client"

import { useState, useEffect } from "react"
import { FiPhone, FiLock, FiPackage, FiUserPlus, FiLogIn, FiUser, FiMail, FiMapPin } from "react-icons/fi"
import { toast } from "react-toastify"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import API from "../../utils/api"
import PropTypes from "prop-types"

const PackageBookingFlow = ({ packageData, onClose }) => {
  const navigate = useNavigate()
  const { login, isProfileComplete } = useAuth()
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [customerId, setCustomerId] = useState("")
  const [loading, setLoading] = useState(false)
  const [timer, setTimer] = useState(60)
  const [showOtpInput, setShowOtpInput] = useState(false)
  const [showRegistrationForm, setShowRegistrationForm] = useState(false)
  const [showProfileForm, setShowProfileForm] = useState(false)
  const [isRegisteredUser, setIsRegisteredUser] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
  })

  const startResendTimer = () => {
    setTimer(60)
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const sendOTP = async (phone) => {
    try {
      const response = await API.post(
        "/api/customers/login/send-otp",
        { phoneNumber: phone },
        {
          headers: {
            'Content-Type': 'application/json',
          }
        }
      )
      return response.data
    } catch (error) {
      console.error("OTP Error Details:", error.response?.data)
      if (error.response?.status === 404) {
        return { success: false, message: "User not found" }
      }
      if (error.response?.status === 500) {
        toast.error("Server error. Please try again later.")
        return { success: false, message: "Server error" }
      }
      throw error
    }
  }

  const handleSendOTP = async (e) => {
    e.preventDefault()
    if (!phone) {
      toast.error("Please enter your phone number")
      return
    }

    if (phone.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number")
      return
    }

    setLoading(true)
    try {
      const response = await sendOTP(phone)
      if (response.success) {
        setCustomerId(response.customerId)
        setShowOtpInput(true)
        setIsRegisteredUser(true)
        startResendTimer()
        toast.success("OTP sent successfully")
      } else if (response.message === "User not found") {
        setShowRegistrationForm(true)
        setIsRegisteredUser(false)
      }
    } catch (error) {
      console.error("Error sending OTP:", error)
      if (error.response?.status === 500) {
        toast.error("Server error. Please try again later.")
      } else {
        toast.error("Failed to send OTP. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    if (!otp) {
      toast.error("Please enter the OTP")
      return
    }

    setLoading(true)
    try {
      const response = await API.post(
        "/api/customers/login/verify-otp",
        {
          customerId,
          otp,
        }
      )

      if (response.data.success) {
        toast.success("OTP verified successfully")
        // Login the user
        await login(response.data.user)
        
        // Close the modal
        onClose()

        // Check if profile is complete
        if (!isProfileComplete) {
          setShowProfileForm(true)
        } else {
        // Navigate to package detail page with booking modal open
        navigate(`/package/${packageData._id}`, {
          state: {
            showBookingFlow: true,
            packageData,
            openBookingModal: true,
            fromBookingFlow: true
          }
        })
        }
      }
    } catch (error) {
      console.error("Error verifying OTP:", error)
      if (error.response?.status === 500) {
        toast.error("Server error. Please try again later.")
      } else {
        toast.error("Invalid OTP. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.location) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)
    try {
      const response = await API.post(
        "/api/customers/send-otp",
        {
          phone,
          ...formData
        }
      )

      if (response.data.success) {
        toast.success("Registration successful! Please verify your OTP.")
        setShowRegistrationForm(false)
        setShowOtpInput(true)
        setCustomerId(response.data.customerId)
        startResendTimer()
      }
    } catch (error) {
      console.error("Registration error:", error)
      toast.error(error.response?.data?.message || "Registration failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.location) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        toast.error("Session expired. Please login again.")
        return
      }

      const response = await API.put(
        `/api/customers/profile/${customerId}`,
        {
          ...formData,
          phone
        }
      )

      if (response.data.success) {
        // Show success message
        toast.success("Profile updated successfully!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
        
        // Update user data in context
        await login(response.data.data)
        
        // Close the form
        onClose()
        
        // Navigate to package detail page with booking modal open
        navigate(`/package/${packageData._id}`, {
      state: {
            showBookingFlow: true,
            packageData,
            openBookingModal: true,
            fromBookingFlow: true
          }
        })
      }
    } catch (error) {
      console.error("Profile update error:", error)
      if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.")
      } else {
        toast.error(error.response?.data?.message || "Failed to update profile. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {!showOtpInput && !showRegistrationForm && !showProfileForm ? "Login to Book" : 
             showRegistrationForm ? "Register to Book" :
             showProfileForm ? "Complete Your Profile" : "Verify OTP"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {/* Package Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#0E2D33]/10 rounded-lg">
              <FiPackage className="text-[#0E2D33] text-xl" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">{packageData.name}</h3>
              <p className="text-sm text-gray-600">₹{packageData.offerPrice.toLocaleString("en-IN")}</p>
            </div>
          </div>
        </div>

        {showRegistrationForm ? (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="h-5 w-5 text-[#0E2D33]" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMail className="h-5 w-5 text-[#0E2D33]" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                Location *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMapPin className="h-5 w-5 text-[#0E2D33]" />
                </div>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                  placeholder="Enter your location"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white text-lg font-medium transition-all duration-200 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#0E2D33] hover:bg-[#FF8744] transform hover:scale-105"
              }`}
            >
              {loading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
              ) : (
                "Register & Continue"
              )}
            </button>
          </form>
        ) : showProfileForm ? (
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="h-5 w-5 text-[#0E2D33]" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMail className="h-5 w-5 text-[#0E2D33]" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                Location *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMapPin className="h-5 w-5 text-[#0E2D33]" />
                </div>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                  placeholder="Enter your location"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white text-lg font-medium transition-all duration-200 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#0E2D33] hover:bg-[#FF8744] transform hover:scale-105"
              }`}
            >
              {loading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
              ) : (
                "Complete Profile & Continue"
              )}
            </button>
          </form>
        ) : !showOtpInput ? (
          <form onSubmit={handleSendOTP}>
            <div className="space-y-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiPhone className="h-5 w-5 text-[#0E2D33]" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33] text-lg"
                    placeholder="Enter your mobile number"
                    maxLength={10}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || phone.length !== 10}
                className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white text-lg font-medium transition-all duration-200 ${
                  loading || phone.length !== 10
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#0E2D33] hover:bg-[#FF8744] transform hover:scale-105"
                }`}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
                ) : (
                  "Send OTP"
                )}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP}>
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-[#0E2D33]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  {isRegisteredUser ? (
                    <FiLogIn className="h-10 w-10 text-[#0E2D33]" />
                  ) : (
                    <FiLock className="h-10 w-10 text-[#0E2D33]" />
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Enter the 4-digit code sent to
                  <br />
                  <span className="font-medium text-gray-900">
                    {phone.replace(/(\d{3})(\d{3})(\d{4})/, "+91 $1 $2 $3")}
                  </span>
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-center space-x-4">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "").slice(0, 4)
                      setOtp(value)
                    }}
                    className="block w-48 py-3 text-center text-3xl tracking-widest border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                    placeholder="0000"
                    maxLength={4}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoFocus
                  />
                </div>

                <p className="text-center text-sm text-gray-500">
                  Didn&apos;t receive the code?{" "}
                  {timer > 0 ? (
                    <span className="text-gray-400">Resend in {timer}s</span>
                  ) : (
                    <button
                      onClick={() => {
                        setShowOtpInput(false)
                        setOtp("")
                        setCustomerId("")
                      }}
                      className="font-medium text-[#0E2D33] hover:text-[#FF8744]"
                    >
                      Resend OTP
                    </button>
                  )}
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || otp.length !== 4}
                className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white text-lg font-medium transition-all duration-200 ${
                  loading || otp.length !== 4
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#0E2D33] hover:bg-[#FF8744] transform hover:scale-105"
                }`}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
                ) : (
                  "Verify & Continue"
                )}
              </button>

              <div className="text-center">
                <button
                  onClick={() => {
                    setShowOtpInput(false)
                    setOtp("")
                    setCustomerId("")
                  }}
                  className="text-sm font-medium text-[#0E2D33] hover:text-[#FF8744]"
                >
                  Change phone number
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

PackageBookingFlow.propTypes = {
  packageData: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    offerPrice: PropTypes.number.isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
}

export default PackageBookingFlow 