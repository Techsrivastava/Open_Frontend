"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { FiX, FiUser, FiMail, FiPhone, FiMapPin } from "react-icons/fi"
import { toast } from "react-hot-toast"
import PropTypes from "prop-types"
import { useNavigate } from "react-router-dom"

const ProfileCompletionModal = ({ isOpen, onClose, onComplete, redirectUrl }) => {
  const { user, updateProfile } = useAuth()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
  })

  // Update form data when user data changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        location: user.location || "",
      })
    }
  }, [user])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Validate required fields
      if (!formData.name || !formData.phone || !formData.location) {
        toast.error("Please fill in all required fields")
        setLoading(false)
        return
      }

      // Validate email format if provided
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (formData.email && !emailRegex.test(formData.email)) {
        toast.error("Please enter a valid email address")
        setLoading(false)
        return
      }

      const updatedUser = await updateProfile(formData)
      if (updatedUser) {
        // Cache the updated user data with timestamp
        localStorage.setItem(`user_${updatedUser._id}`, JSON.stringify(updatedUser))
        localStorage.setItem(`user_${updatedUser._id}_timestamp`, Date.now().toString())
        
        // Show success message
        toast.success("Profile updated successfully!")

        // Close the modal first
        onClose()
        
        // Call onComplete with updated user data
        if (onComplete) {
          onComplete(updatedUser)
        }

        // If there's a redirect URL, navigate to it
        if (redirectUrl) {
          navigate(redirectUrl)
        }
      }
    } catch (error) {
      console.error("Failed to update profile:", error)
      toast.error(error.message || "Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative animate-fadeIn">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
          <FiX size={24} />
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">Complete Your Profile</h2>
        <p className="text-gray-600 mb-6">Please provide your details to continue with your booking.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiUser className="text-gray-400" />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail className="text-gray-400" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                placeholder="Enter your email"
                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiPhone className="text-gray-400" />
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                placeholder="Enter your phone number"
                pattern="[0-9]{10}"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMapPin className="text-gray-400" />
              </div>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]"
                placeholder="Enter your location"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-medium transition-all duration-300 ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0E2D33] hover:bg-[#FF8744]"
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                <span>Updating...</span>
              </div>
            ) : (
              "Save & Continue"
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

ProfileCompletionModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onComplete: PropTypes.func,
  redirectUrl: PropTypes.string
}

export default ProfileCompletionModal
