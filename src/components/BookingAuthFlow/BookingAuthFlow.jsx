import { useState } from "react"
import { FiPhone, FiLock, FiArrowRight, FiPackage, FiX } from "react-icons/fi"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import axios from "axios"

const BookingAuthFlow = ({ packageData, onClose }) => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [customerId, setCustomerId] = useState("")
  const [loading, setLoading] = useState(false)
  const [timer, setTimer] = useState(0)
  const [isNewUser, setIsNewUser] = useState(false)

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
    })
  }

  const handleSendOTP = async () => {
    if (!phone.match(/^[0-9]{10}$/)) {
      showToast("error", "Please enter a valid 10-digit phone number")
      return
    }

    try {
      setLoading(true)
      // First try to send login OTP
      const response = await axios.post("https://openbacken-production.up.railway.app/api/customers/send-otp", {
        phone: phone
      })
      
      if (!response.data.success) {
        throw new Error(response.data.message || "Failed to send OTP")
      }

      setCustomerId(response.data.customerId)
      setStep("otp")
      startResendTimer()
      showToast("success", "OTP sent successfully! Please check your phone.")
    } catch (error) {
      console.error("Send OTP Error:", error)
      const errorMessage = error.response?.data?.message || error.message
      
      // If user is not registered, switch to registration flow
      if (errorMessage.toLowerCase().includes("not registered")) {
        setIsNewUser(true)
        try {
          const regResponse = await axios.post("https://openbacken-production.up.railway.app/api/customers/send-otp", {
            phone: phone,
            isRegistration: true
          })
          if (regResponse.data.success) {
            setCustomerId(regResponse.data.customerId)
            setStep("otp")
            startResendTimer()
            showToast("success", "Registration OTP sent successfully!")
          }
        } catch (regError) {
          showToast("error", "Failed to start registration. Please try again.")
        }
      } else {
        showToast("error", errorMessage)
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
      const endpoint = isNewUser 
        ? "https://openbacken-production.up.railway.app/api/customers/verify-otp"
        : "https://openbacken-production.up.railway.app/api/customers/verify-otp"

      const response = await axios.post(endpoint, {
        customerId: customerId,
        otp: otp,
        isRegistration: isNewUser
      })

      if (!response.data.success) {
        throw new Error(response.data.message || "Verification failed")
      }

      const userData = response.data.data
      await login(userData)
      
      if (isNewUser) {
        // For new users, redirect to complete profile first
        navigate("/profile", {
          state: {
            redirectAfterProfile: `/booking/${packageData._id}`,
            packageData: packageData,
            fromRegistration: true
          }
        })
      } else {
        // For existing users, go directly to booking
        navigate(`/booking/${packageData._id}`, {
          state: { packageData }
        })
      }
      
      onClose()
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

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <FiX size={24} />
        </button>

        <div className="p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {isNewUser ? "Create Account" : "Welcome Back!"}
            </h2>
            <p className="text-gray-600 mt-1">
              {step === "phone" 
                ? "Enter your phone number to continue" 
                : "We've sent you a verification code"}
            </p>
          </div>

          {/* Package Info */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#0E2D33]/10 rounded-lg">
                <FiPackage className="text-[#0E2D33] text-xl" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{packageData.name}</h3>
                <p className="text-sm text-gray-600">₹{packageData.offerPrice?.toLocaleString("en-IN")}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          {step === "phone" ? (
            <div className="space-y-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiPhone className="text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                    placeholder="Enter your mobile number"
                    maxLength={10}
                  />
                </div>
              </div>

              <button
                onClick={handleSendOTP}
                disabled={loading || phone.length !== 10}
                className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white font-medium transition-all duration-200 ${
                  loading || phone.length !== 10
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#0E2D33] hover:bg-[#FF8744]"
                }`}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                ) : (
                  <>
                    Continue <FiArrowRight className="ml-2" />
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0E2D33]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiLock className="h-8 w-8 text-[#0E2D33]" />
                </div>
                <p className="text-sm text-gray-600">
                  Enter the 4-digit code sent to
                  <br />
                  <span className="font-medium text-gray-900">
                    {phone.replace(/(\d{3})(\d{3})(\d{4})/, "+91 $1 $2 $3")}
                  </span>
                </p>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  className="block w-full text-center text-2xl tracking-widest py-3 border border-gray-300 rounded-lg focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                  placeholder="0000"
                  maxLength={4}
                />

                <p className="text-center text-sm text-gray-500">
                  Didn't receive the code?{" "}
                  {timer > 0 ? (
                    <span>Resend in {timer}s</span>
                  ) : (
                    <button
                      onClick={handleSendOTP}
                      disabled={loading}
                      className="font-medium text-[#0E2D33] hover:text-[#FF8744]"
                    >
                      Resend OTP
                    </button>
                  )}
                </p>
              </div>

              <button
                onClick={handleVerifyOTP}
                disabled={loading || otp.length !== 4}
                className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white font-medium transition-all duration-200 ${
                  loading || otp.length !== 4
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#0E2D33] hover:bg-[#FF8744]"
                }`}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                ) : (
                  "Verify & Continue"
                )}
              </button>

              <button
                onClick={() => setStep("phone")}
                className="w-full text-center text-sm font-medium text-[#0E2D33] hover:text-[#FF8744]"
              >
                Change phone number
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookingAuthFlow 