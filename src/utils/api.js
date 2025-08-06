import axios from 'axios';

// Create API instance with optimized settings
const API = axios.create({
  baseURL: 'https://openbacken-production.up.railway.app',
  timeout: 15000, // 15 second timeout
  headers: {
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache',
    'x-api-key': 'sph6q' // Add API key
  }
});

// Add request interceptor for authentication and performance
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  
  // Add timestamp to prevent caching
  req.params = {
    ...req.params,
    _t: Date.now()
  };
  
  return req;
});

// Add response interceptor for error handling and caching
API.interceptors.response.use(
  (response) => {
    // Cache successful responses
    if (response.config.method === 'get') {
      const cacheKey = response.config.url;
      localStorage.setItem(cacheKey, JSON.stringify({
        data: response.data,
        timestamp: Date.now()
      }));
    }
    return response;
  },
  async (error) => {
    // Try to get from cache if request fails
    if (error.config.method === 'get') {
      const cacheKey = error.config.url;
      const cachedData = localStorage.getItem(cacheKey);
      if (cachedData) {
        const { data, timestamp } = JSON.parse(cachedData);
        // Return cached data if it's less than 5 minutes old
        if (Date.now() - timestamp < 5 * 60 * 1000) {
          return { data };
        }
      }
    }
    
    if (error.code === 'ECONNABORTED') {
      // Handle timeout errors with more descriptive message
      console.error('Request timeout - Server taking too long to respond');
      return Promise.reject(new Error('Server is taking longer than expected. Please try again.'));
    }
    return Promise.reject(error);
  }
);

export default API;
