import axios from "axios"

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://openbacken-production.up.railway.app/api"

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      console.log("Axios request with token:", token.substring(0, 20) + "...")
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log("Axios response success:", response.config.url)
    return response
  },
  (error) => {
    console.error("Axios response error:", error.response?.data || error.message)

    // Handle specific error cases
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem("token")
      window.location.href = "/login"
    }

    return Promise.reject(error)
  },
)

// Package sections service
export const packageSections = {
  // Get featured packages
  getFeatured: async () => {
    try {
      const response = await apiClient.get("/packages/featured")
      return {
        data: response.data.packages || response.data || [],
        success: true,
      }
    } catch (error) {
      console.error("Error fetching featured packages:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch featured packages")
    }
  },

  // Get all packages with pagination
  getAll: async (params = {}) => {
    try {
      const response = await apiClient.get("/packages", { params })
      return {
        data: response.data.packages || response.data || [],
        pagination: response.data.pagination || {},
        success: true,
      }
    } catch (error) {
      console.error("Error fetching packages:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch packages")
    }
  },

  // Get package by slug
  getBySlug: async (slug) => {
    try {
      const response = await apiClient.get(`/packages/${slug}`)
      return {
        data: response.data.package || response.data || {},
        success: true,
      }
    } catch (error) {
      console.error("Error fetching package:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch package")
    }
  },

  // Get packages by category
  getByCategory: async (categoryId, params = {}) => {
    try {
      const response = await apiClient.get(`/packages/category/${categoryId}`, { params })
      return {
        data: response.data.packages || response.data || [],
        pagination: response.data.pagination || {},
        success: true,
      }
    } catch (error) {
      console.error("Error fetching packages by category:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch packages by category")
    }
  },

  // Search packages
  search: async (query, params = {}) => {
    try {
      const response = await apiClient.get("/packages/search", {
        params: { q: query, ...params },
      })
      return {
        data: response.data.packages || response.data || [],
        pagination: response.data.pagination || {},
        success: true,
      }
    } catch (error) {
      console.error("Error searching packages:", error)
      throw new Error(error.response?.data?.message || "Failed to search packages")
    }
  },
}

// Categories service
export const categoriesService = {
  getAll: async () => {
    try {
      const response = await apiClient.get("/categories")
      return {
        data: response.data.categories || response.data || [],
        success: true,
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch categories")
    }
  },
}

// Reviews service
export const reviewsService = {
  getByPackage: async (packageId) => {
    try {
      const response = await apiClient.get(`/reviews/package/${packageId}`)
      return {
        data: response.data.reviews || response.data || [],
        success: true,
      }
    } catch (error) {
      console.error("Error fetching reviews:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch reviews")
    }
  },

  create: async (reviewData) => {
    try {
      const response = await apiClient.post("/reviews", reviewData)
      return {
        data: response.data.review || response.data || {},
        success: true,
      }
    } catch (error) {
      console.error("Error creating review:", error)
      throw new Error(error.response?.data?.message || "Failed to create review")
    }
  },
}

// Bookings service
export const bookingsService = {
  create: async (bookingData) => {
    try {
      const response = await apiClient.post("/bookings", bookingData)
      return {
        data: response.data.booking || response.data || {},
        success: true,
      }
    } catch (error) {
      console.error("Error creating booking:", error)
      throw new Error(error.response?.data?.message || "Failed to create booking")
    }
  },

  getUserBookings: async () => {
    try {
      const response = await apiClient.get("/bookings/user")
      return {
        data: response.data.bookings || response.data || [],
        success: true,
      }
    } catch (error) {
      console.error("Error fetching user bookings:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch bookings")
    }
  },
}

// Notifications service
export const notificationsService = {
  getByUser: async (userId) => {
    try {
      const response = await apiClient.get(`/notifications?userId=${userId}`)
      return {
        data: response.data.notifications || response.data || [],
        success: true,
      }
    } catch (error) {
      console.error("Error fetching notifications:", error)
      throw new Error(error.response?.data?.message || "Failed to fetch notifications")
    }
  },

  markAsRead: async (notificationId) => {
    try {
      const response = await apiClient.patch(`/notifications/${notificationId}/read`)
      return {
        data: response.data || {},
        success: true,
      }
    } catch (error) {
      console.error("Error marking notification as read:", error)
      throw new Error(error.response?.data?.message || "Failed to mark notification as read")
    }
  },
}

// Export the main API client for custom requests
export default apiClient
