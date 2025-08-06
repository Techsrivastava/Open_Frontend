"use client"

import { useState } from "react"
import { FiPhone, FiLock, FiArrowRight, FiPackage, FiX, FiUser, FiMail, FiMapPin } from "react-icons/fi"
import { toast } from "react-toastify"
import { useNavigate, Link, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import axios from "axios"
import logo from "../../assets/logo.png"

const UserLogin = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [step, setStep] = useState("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [customerId, setCustomerId] = useState("")
  const [loading, setLoading] = useState(false)
  const [timer, setTimer] = useState(0)
  const [showSignupPopup, setShowSignupPopup] = useState(false)

  // Get the redirect path and package data from location state
  const redirectPath = location.state?.from || "/profile"
  const packageData = location.state?.packageData
  const isBookingFlow = typeof location.state?.from === "string" && location.state.from.includes("/packages/")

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

  const sendLoginOTP = async (phone) => {
    try {
      const response = await axios.post("https://openbacken-production.up.railway.app/api/customers/login/send-otp", {
        phone: phone,
      })

      if (!response.data.success) {
        throw new Error(response.data.message || "Failed to send OTP")
      }

      return response.data.customerId
    } catch (error) {
      console.error("Error sending OTP:", error.response?.data?.message || error.message)
      throw error
    }
  }

  const verifyLoginOTP = async (customerId, otp) => {
    try {
      const response = await axios.post("https://openbacken-production.up.railway.app/api/login/verify-otp", {
        customerId: customerId,
        otp: otp,
      })

      if (!response.data.success) {
        throw new Error(response.data.message || "Verification failed")
      }

      return response.data.data
    } catch (error) {
      console.error("Error verifying OTP:", error.response?.data?.message || error.message)
      throw error
    }
  }

  const handleSendOTP = async () => {
    if (!phone.match(/^[0-9]{10}$/)) {
      showToast("error", "Please enter a valid 10-digit phone number")
      return
    }

    try {
      setLoading(true)
      const customerId = await sendLoginOTP(phone)
      setCustomerId(customerId)
      setStep("otp")
      startResendTimer()
      showToast("success", "OTP sent successfully! Please check your phone.")
    } catch (error) {
      console.error("Send OTP Error:", error)
      const errorMessage = error.response?.data?.message || error.message || "Failed to send OTP. Please try again."
      showToast("error", errorMessage)

      if (
        errorMessage &&
        (errorMessage.toLowerCase().includes("not registered") ||
         errorMessage.toLowerCase().includes("customer not found"))
      ) {
        setShowSignupPopup(true)
        return
      }
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async () => {
    if (!otp.match(/^[0-9]{4}$/)) {
      showToast("error", "Please enter a valid 4-digit OTP")
      return
    }

    try {
      setLoading(true)
      const response = await axios.post("https://openbacken-production.up.railway.app/api/customers/verify-otp", {
        customerId: customerId,
        otp: otp,
      })

      if (!response.data.success) {
        throw new Error(response.data.message || "Verification failed")
      }

      console.log("Login response:", response.data)
      
      // Extract user data and token from response
      const userData = response.data.data
      const token = response.data.token || userData.token
      
      if (!token) {
        console.error("No token received in login response")
        showToast("error", "Login successful but session failed. Please try again.")
        return
      }

      // Prepare user data with token for login
      const userDataWithToken = {
        ...userData,
        token: token
      }

      // Use the login function from AuthContext
      await login(userDataWithToken, location.state)

      showToast("success", "Login successful! Welcome back!")

      // The navigation will be handled by the login function in AuthContext
    } catch (error) {
      console.error("Verify OTP Error:", error)
      const errorMessage = error.response?.data?.message || error.message
      showToast("error", errorMessage)

      if (errorMessage.toLowerCase().includes("expired")) {
        setStep("phone")
        setOtp("")
        setCustomerId("")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSignupRedirect = () => {
    setShowSignupPopup(false)
    navigate("/signup", {
      state: {
        ...location.state,
        phone: phone,
      },
    })
  }

  return (
    <>
    <div
      className="min-h-screen flex relative overflow-hidden"
      style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, overflowY: "auto" }}
    >
        {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Mountain Background"
          className="w-full h-full object-cover"
          style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%" }}
        />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70"></div>
      </div>

      <div className="w-full max-w-md mx-auto relative z-10 flex items-center justify-center p-4">
        <div className="w-full">
            {/* Enhanced Header */}
          <div className="text-center mb-8">
              <div className="backdrop-blur-md p-4 rounded-2xl inline-block mb-6 shadow-lg border border-white/20">
              <img
                src={ logo }
                alt="Open Door Expeditions Logo"
                   width={120}
              height={40}
              className="object-contain"
              priority
              />
            </div>
              <h2 className="text-4xl font-bold text-white mb-3 text-shadow-lg">
              {step === "phone" ? "Welcome Back!" : "Verify Your Number"}
            </h2>
              <p className="text-lg text-white/90 text-shadow mb-4">
                {step === "phone" ? "Ready for your next adventure?" : "We've sent you a verification code"}
              </p>

          {/* Package Info Card - Show only in booking flow */}
          {isBookingFlow && packageData && (
                <div className="bg-white/95 backdrop-blur-md p-4 rounded-xl border border-white/20 mb-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-[#0E2D33]/10 rounded-lg">
                  <FiPackage className="text-[#0E2D33] text-xl" />
                </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{packageData.name}</h3>
                      <p className="text-sm text-gray-600">{packageData.location} • {packageData.duration}</p>
                </div>
              </div>
            </div>
          )}
            </div>

            {/* Enhanced Form Container */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
            {step === "phone" ? (
              <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                    <div className="relative">
                      <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent transition-all"
                      maxLength={10}
                    />
                  </div>
                </div>

                <button
                  onClick={handleSendOTP}
                    disabled={loading || !phone.match(/^[0-9]{10}$/)}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                      loading || !phone.match(/^[0-9]{10}$/)
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-[#0E2D33] text-white hover:bg-[#FF8744] hover:shadow-lg transform hover:-translate-y-0.5"
                  }`}
                >
                  {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        <span>Sending OTP...</span>
                      </>
                  ) : (
                    <>
                        <span>Send OTP</span>
                        <FiArrowRight className="text-lg" />
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enter OTP
                    </label>
                    <div className="relative">
                      <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="Enter 4-digit OTP"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent transition-all text-center text-lg font-mono"
                      maxLength={4}
                    />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      OTP sent to +91 {phone}
                    </p>
                  </div>

                  <button
                    onClick={handleVerifyOTP}
                    disabled={loading || !otp.match(/^[0-9]{4}$/)}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                      loading || !otp.match(/^[0-9]{4}$/)
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-[#0E2D33] text-white hover:bg-[#FF8744] hover:shadow-lg transform hover:-translate-y-0.5"
                    }`}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <span>Verify & Login</span>
                        <FiArrowRight className="text-lg" />
                      </>
                    )}
                  </button>
                  
                  <div className="text-center">
                    <button
                      onClick={() => {
                        setStep("phone")
                        setOtp("")
                        setCustomerId("")
                      }}
                      className="text-[#0E2D33] hover:text-[#FF8744] text-sm font-medium transition-colors"
                    >
                      ← Back to Phone Number
                    </button>
                  </div>
                  
                  {timer > 0 ? (
                    <div className="text-center text-sm text-gray-600">
                      Resend OTP in {timer}s
                    </div>
                  ) : (
                    <div className="text-center">
                      <button
                        onClick={handleSendOTP}
                        className="text-[#0E2D33] hover:text-[#FF8744] text-sm font-medium transition-colors"
                      >
                        Resend OTP
                      </button>
                    </div>
                    )}
                </div>
              )}
            </div>

            {/* Enhanced Footer */}
            <div className="text-center mt-6">
              <p className="text-white/80 text-sm">
                {step === "phone" ? "Don't have an account? " : "Need help? "}
                {step === "phone" ? (
                  <button
                    onClick={() => setShowSignupPopup(true)}
                    className="font-medium text-[#0E2D33] hover:text-[#FF8744] transition-colors"
                  >
                    Create Account
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    className="font-medium text-[#0E2D33] hover:text-[#FF8744] transition-colors"
                  >
                    Contact Support
                  </Link>
                )}
              </p>
          </div>
          </div>
        </div>
      </div>

      {/* Registration Popup */}
      {showSignupPopup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowSignupPopup(false)}></div>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl transform transition-all">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0E2D33]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUser className="text-[#0E2D33] text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">🌟 Hello, new explorer!</h3>
              <p className="text-gray-600 mb-6">
                This phone number isn't registered yet. Join our community of adventure seekers and start exploring the world with us!
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={handleSignupRedirect}
                  className="w-full bg-[#0E2D33] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#FF8744] transition-colors"
                >
                  🚀 Join the Adventure
                </button>
                <button
                  onClick={() => setShowSignupPopup(false)}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  🔄 Try Different Number
                </button>
          </div>
        </div>
      </div>
    </div>
      )}
    </>
  )
}

export default UserLogin
