"use client"

import { createContext, useState, useEffect, useContext } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import api from "../config/axios"
import { toast } from "react-toastify"
import axios from "axios"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [isProfileComplete, setIsProfileComplete] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const userId = localStorage.getItem("userId")
      const token = localStorage.getItem("token")

      if (!userId || !token) {
        console.log("No auth data found in checkAuth")
        setLoading(false)
        return
      }

      console.log("Checking auth for user:", userId, "Token exists:", !!token)

      // Set auth header for future requests
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`

      const response = await axios.get(`https://openbacken-production.up.railway.app/api/customers/${userId}`)
      
      if (response.data.success) {
        console.log("Auth check successful - user authenticated")
        setUser(response.data.data)
        setIsProfileComplete(response.data.data.isProfileComplete)
      } else {
        console.log("Auth check failed - clearing data")
        localStorage.removeItem("userId")
        localStorage.removeItem("token")
        delete axios.defaults.headers.common["Authorization"]
        setUser(null)
        setIsProfileComplete(false)
      }
    } catch (error) {
      console.error("Auth check failed:", error)
      if (error.response?.status === 401) {
        console.log("401 error in checkAuth - clearing data")
        localStorage.removeItem("userId")
        localStorage.removeItem("token")
        delete axios.defaults.headers.common["Authorization"]
        setUser(null)
        setIsProfileComplete(false)
      } else {
        console.log("Non-401 error in checkAuth - keeping auth data")
        // For non-401 errors, don't clear auth data as it might be a temporary issue
      }
    } finally {
      setLoading(false)
    }
  }

  const login = async (userData, redirectState) => {
    try {
      setUser(userData)
      setIsProfileComplete(userData.isProfileComplete)
      localStorage.setItem("userId", userData._id)
      localStorage.setItem("token", userData.token)
      axios.defaults.headers.common["Authorization"] = `Bearer ${userData.token}`

      // Use redirectState if provided, else fallback to location.state
      const state = redirectState || location.state || {}
      const redirectPath = state.from || "/profile"
      const packageData = state.packageData

      navigate(redirectPath, {
        state: packageData ? { packageData } : undefined
      })
    } catch (error) {
      console.error("Login failed:", error)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    setIsProfileComplete(false)
    localStorage.removeItem("userId")
    localStorage.removeItem("token")
    delete axios.defaults.headers.common["Authorization"]
    navigate("/login")
  }

  const register = async (userData) => {
    try {
      const response = await api.post("/api/customers/send-otp", userData)
      if (response.status === 201) {
        toast.success("Registration successful! Please login.")
        navigate("/login")
      } else {
        toast.error("Registration failed.")
      }
    } catch (error) {
      console.error("Registration error:", error)
      toast.error("Registration failed. Please try again.")
    }
  }

  const updateProfile = async (profileData) => {
    try {
      const token = localStorage.getItem("token")
      const userId = localStorage.getItem("userId")
      
      if (!userId || !token) {
        toast.error("Session expired. Please login again.")
        return
      }

      const response = await api.put(`/api/customers/profile/${userId}`, profileData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      })

      if (response.data.success) {
        const updatedUser = {
          ...user,
          ...response.data.data,
          isProfileComplete: true
        }
        setUser(updatedUser)
        setIsProfileComplete(true)
        setShowProfileModal(false)
        toast.success("Profile updated successfully")

        // Check if we're in a booking flow
        if (location.state?.packageData) {
          // Navigate back to package detail with booking modal open
          navigate(`/package/${location.state.packageData._id}`, {
            state: {
              showBookingFlow: true,
              packageData: location.state.packageData,
              openBookingModal: true,
              fromProfileUpdate: true
            }
          })
        } else {
          // If not in booking flow, stay on the same page
          // Don't navigate to keep the user where they are
        }
        return updatedUser
      } else {
        toast.error(response.data.message || "Failed to update profile")
      }
    } catch (error) {
      console.error("Profile update error:", error)
      if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else if (error.message.includes('timeout') || error.message.includes('taking longer')) {
        toast.error("Server is taking longer than expected. Please try again.")
      } else {
        toast.error("Failed to update profile. Please try again.")
      }
      throw error
    }
  }

  const checkProfileCompletion = (user) => {
    return !!(user?.firstName && user?.lastName && user?.phone && user?.address)
  }

  const showToast = (type, message) => {
    toast[type](message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    })
  }

  const updateUser = async (userData) => {
    try {
      setUser(userData)
      setIsProfileComplete(userData.isProfileComplete || false)
      return userData
    } catch (error) {
      console.error("Update user error:", error)
      throw error
    }
  }

  const value = {
    user,
    loading,
    isProfileComplete,
    login,
    logout,
    register,
    updateProfile,
    updateUser,
    showProfileModal,
    setShowProfileModal,
    checkProfileCompletion,
    checkAuth,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
