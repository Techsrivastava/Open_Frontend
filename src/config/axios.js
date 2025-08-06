import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://openbacken-production.up.railway.app',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Axios request with token:', token.substring(0, 20) + '...');
    } else {
      console.log('Axios request without token');
    }

    // If we are sending FormData, let the browser set the Content-Type header.
    // This is crucial for file uploads.
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    return config;
  },
  (error) => {
    console.error('Axios request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('Axios response success:', response.config.url);
    return response;
  },
  (error) => {
    console.error('Axios response error:', error.response?.status, error.config?.url);
    
    if (error.response?.status === 401) {
      console.log('401 error detected - checking if user is actually authenticated');
      const userId = localStorage.getItem('userId');
      const token = localStorage.getItem('token');
      
      // Only clear auth data if we actually have auth data
      if (userId && token) {
        console.log('Clearing auth data due to 401 error');
        localStorage.removeItem('userId');
        localStorage.removeItem('token');
        localStorage.removeItem('customerData');
      }
      // Don't auto-redirect - let the component handle it
    }
    return Promise.reject(error);
  }
);

export default api; 