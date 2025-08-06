"use client"

import { useState } from "react"
import { FiPhone, FiLock, FiPackage, FiArrowRight } from "react-icons/fi"
import { toast } from "react-toastify"
import { useNavigate, Link, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import axios from "axios"
import logo from "../../assets/logo.png"

const UserSignup = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [step, setStep] = useState("phone")
  const [loading, setLoading] = useState(false)
  const [phone, setPhone] = useState(location.state?.phone || "")
  const [otp, setOtp] = useState("")
  const [customerId, setCustomerId] = useState("")
  const [isBookingFlow] = useState(location.state?.fromBooking || false)
  const [packageData] = useState(location.state?.packageData || null)
  const [timer, setTimer] = useState(0)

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

  const sendRegistrationOTP = async (phone) => {
    try {
      const response = await axios.post(
        "https://openbacken-production.up.railway.app/api/customers/send-otp",
        { phone },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      return response.data
    } catch (error) {
      console.error("OTP Error Details:", error.response?.data)
      if (error.response?.status === 400 && error.response?.data?.message === "Phone number already registered") {
        navigate("/login", {
          state: {
            phone,
            packageData,
            fromBooking: true,
            message: "Phone number already registered. Please login instead.",
          },
        })
        return { success: false, message: "Phone number already registered" }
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
      const response = await sendRegistrationOTP(phone)
      if (response.success) {
        setCustomerId(response.customerId)
        setStep("otp")
        startResendTimer()
        toast.success("OTP sent successfully")
      }
    } catch (error) {
      console.error("Send OTP Error:", error)
      if (error.response?.status === 400) {
        if (error.response?.data?.message === "Phone number already registered") {
          return
        }
        toast.error(error.response?.data?.message || "Invalid phone number")
      } else if (error.response?.status === 500) {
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
      const response = await axios.post(
        "https://openbacken-production.up.railway.app/api/customers/verify-otp",
        {
          customerId,
          otp,
          phone,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      if (response.data.success) {
        console.log("Signup response:", response.data)

        // Extract user data and token from response
        const userData = response.data.data
        const token = response.data.token || userData.token

        if (!token) {
          console.error("No token received in signup response")
          toast.error("Registration successful but login failed. Please login manually.")
          navigate("/login")
          return
        }

        // Prepare user data with token for login
        const userDataWithToken = {
          ...userData,
          token: token,
        }

        toast.success("Registration successful! Welcome to Open Door Expeditions! 🎉")

        // Automatically log the user in with the token
        await login(userDataWithToken, location.state)
        console.log("UserSignup.jsx redirect debug:", location.state)

        // Set flag for new user celebration
        localStorage.setItem("isNewUser", "true")

        if (location.state?.from) {
          navigate(location.state.from, { state: { ...location.state, isNewUser: true } })
        } else {
          navigate("/profile", { state: { isNewUser: true } })
        }
      }
    } catch (error) {
      console.error("Verify OTP Error:", error)
      if (error.response?.status === 400) {
        toast.error(error.response?.data?.message || "Invalid OTP")
      } else if (error.response?.status === 500) {
        toast.error("Server error. Please try again later.")
      } else {
        toast.error("Failed to verify OTP. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex relative overflow-hidden fixed inset-0 overflow-y-auto">
      {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Mountain Background"
          className="w-full h-full object-cover fixed inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70"></div>
      </div>

      <div className="w-full max-w-md mx-auto relative z-10 flex items-center justify-center p-4">
        <div className="w-full">
          {/* Enhanced Header */}
          <div className="text-center mb-8">
            <div className="backdrop-blur-md p-4 rounded-2xl inline-block mb-6 shadow-lg border border-white/20">
              <img src={logo || "/placeholder.svg"}
               alt="Open Door Expeditions Logo" 
               width={120}
              height={40}
              className="object-contain"
              priority />
            </div>
            <h2 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">
              {step === "phone" ? "Ready to Explore? " : "Almost There! "}
            </h2>
            <p className="text-lg text-white/90 drop-shadow mb-4">
              {step === "phone"
                ? "Join thousands of adventurers discovering amazing destinations"
                : "One step away from your first adventure"}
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
                    <p className="text-sm text-gray-600">
                      {packageData.location} • {packageData.duration}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Enhanced Form Container */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
            {step === "phone" ? (
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">📱 Your Adventure Phone Number</label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your 10-digit number"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent transition-all"
                      maxLength={10}
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">We'll send you a magic verification code ✨</p>
                </div>

                <button
                  type="submit"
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
                      <span>Sending Magic Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Start Your Adventure</span>
                      <FiArrowRight className="text-lg" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">🔐 Enter Your Adventure Code</label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter 4-digit magic code"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-transparent transition-all text-center text-lg font-mono"
                      maxLength={4}
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">✨ Magic code sent to +91 {phone}</p>
                </div>

                <button
                  type="submit"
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
                      <span>Creating Your Adventure...</span>
                    </>
                  ) : (
                    <>
                      <span>Join the Community</span>
                      <FiArrowRight className="text-lg" />
                    </>
                  )}
                </button>

                <div className="text-center">
                  <button
                    type="button"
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
                  <div className="text-center text-sm text-gray-600">Resend code in {timer}s</div>
                ) : (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      className="text-[#0E2D33] hover:text-[#FF8744] text-sm font-medium transition-colors"
                    >
                      Resend Adventure Code
                    </button>
                  </div>
                )}
              </form>
            )}
          </div>

         
        </div>
      </div>
    </div>
  )
}

export default UserSignup
