import axios from 'axios';

const BASE_URL = 'https://openbacken-production.up.railway.app/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Customer Authentication Services
export const customerAuth = {
  // Send Registration OTP
  sendRegistrationOTP: async (phone) => {
    try {
      const response = await api.post('/customers/send-otp', { phone });
      return response.data;
    } catch (error) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: error.message || 'Failed to send OTP'
      };
    }
  },

  // Verify Registration OTP
  verifyRegistrationOTP: async (customerId, otp) => {
    try {
      const response = await api.post('/customers/verify-otp', {
        customerId,
        otp: otp.toString()
      });
      
      if (!response.data.success) {
        throw {
          success: false,
          message: response.data.message || 'Verification failed'
        };
      }
      
      return response.data;
    } catch (error) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: error.message || 'Verification failed'
      };
    }
  },

  // Send Login OTP
  sendLoginOTP: async (phone) => {
    try {
      const response = await api.post('/customers/send-otp', { phone });
      return response.data;
    } catch (error) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: error.message || 'Failed to send OTP'
      };
    }
  },

  // Verify Login OTP
  verifyLoginOTP: async (customerId, otp) => {
    try {
      const response = await api.post('/customers/verify-otp', {
        customerId,
        otp: otp.toString()
      });

      if (!response.data.success) {
        throw {
          success: false,
          message: response.data.message || 'Verification failed'
        };
      }

      return response.data;
    } catch (error) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: error.message || 'Verification failed'
      };
    }
  },
};

// Customer Profile Services
export const customerProfile = {
  // Get Customer Profile
  getProfile: async (customerId) => {
    try {
      const response = await api.get(`/customers/profile/${customerId}`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  // Update Customer Profile
  updateProfile: async (customerId, formData) => {
    try {
      const response = await api.put(`/customers/profile/${customerId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};

// Admin Services
export const adminServices = {
  // Get All Customers
  getAllCustomers: async () => {
    try {
      const response = await api.get('/customers');
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  // Create Customer (Admin)
  createCustomer: async (formData) => {
    try {
      const response = await api.post('/customers', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};

// Package Section Endpoints
export const packageSections = {
  getFeatured: async ({ page = 1, limit = 8 } = {}) => {
    const response = await api.get('/packages/featured', { params: { page, limit } });
    return response.data;
  },
  getTrending: async ({ page = 1, limit = 8 } = {}) => {
    const response = await api.get('/packages/trending', { params: { page, limit } });
    return response.data;
  },
  getNew: async ({ page = 1, limit = 8 } = {}) => {
    const response = await api.get('/packages/new', { params: { page, limit } });
    return response.data;
  },
  getTopRated: async ({ page = 1, limit = 8 } = {}) => {
    const response = await api.get('/packages/top-rated', { params: { page, limit } });
    return response.data;
  },
  getByCategory: async (category, { page = 1, limit = 8 } = {}) => {
    const response = await api.get('/packages/by-category', { params: { category, page, limit } });
    return response.data;
  },
  getByTag: async (tag, { page = 1, limit = 8 } = {}) => {
    const response = await api.get(`/packages/tags/${tag}`, { params: { page, limit } });
    return response.data;
  },
};

// Error Handler
const handleApiError = (error) => {
  console.error('API Error:', error);
  if (error.response?.data) {
    return error.response.data;
  }
  return {
    success: false,
    message: error.message || 'An error occurred',
  };
};

export default api; 