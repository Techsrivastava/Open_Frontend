import axios from "../config/axios"
import { toast } from "react-toastify"

export const authService = {
  async isAuthenticated() {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")
    return !!(token && userId)
  },

  async fetchUserProfile() {
    try {
      const userId = localStorage.getItem("userId")
      const token = localStorage.getItem("token")
      
      if (!userId || !token) {
        return null
      }
      
      // Set auth header
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`
      
      const response = await axios.get(`https://openbacken-production.up.railway.app/api/customers/${userId}`)
      
      if (response.data && response.data.success) {
        return response.data.data
      }
      
      return null
    } catch (error) {
      console.error("Error fetching user profile:", error)
      return null
    }
  },

  async handleAuthRedirect(currentPath) {
    try {
      // Check if user is logged in
      const userId = localStorage.getItem("userId")
      const token = localStorage.getItem("token")

      if (!userId || !token) {
        // User is not logged in, redirect to signup
        toast.error("Please login or signup to continue")
        return false
      }

      // Set auth header
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`

      // Verify token is valid by fetching user profile
      const response = await axios.get(`https://openbacken-production.up.railway.app/api/customers/${userId}`)

      if (!response.data.success) {
        throw new Error("Authentication failed")
      }

      return true
    } catch (error) {
      console.error("Auth check failed:", error)

      // Clear invalid auth data
      localStorage.removeItem("userId")
      localStorage.removeItem("token")
      delete axios.defaults.headers.common["Authorization"]

      toast.error("Your session has expired. Please login again.")
      return false
    }
  },

  checkProfileCompletion(userData) {
    if (!userData) return false
    return !!(userData.name && userData.email && userData.phone && userData.location)
  },
  
  logout() {
    localStorage.removeItem("userId")
    localStorage.removeItem("token")
    delete axios.defaults.headers.common["Authorization"]
  }
}

