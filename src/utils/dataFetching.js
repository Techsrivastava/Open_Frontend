import axios from 'axios';

// Cache configuration
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const cache = new Map();

// API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://openbacken-production.up.railway.app';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Cache key generator
const generateCacheKey = (endpoint, params) => {
  return `${endpoint}-${JSON.stringify(params)}`;
};

// Cache handler
const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key, data) => {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
};

// Data fetching functions
export const fetchData = async (endpoint, params = {}) => {
  try {
    const cacheKey = generateCacheKey(endpoint, params);
    const cachedData = getCachedData(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    const response = await api.get(endpoint, { params });
    setCachedData(cacheKey, response.data);
    return response.data;
  } catch (error) {
    console.error(`Error fetching data from ${endpoint}:`, error);
    throw error;
  }
};

// Get destinations from packages
export const getDestinations = async () => {
  try {
    const packages = await fetchData('/api/packages');
    // Extract unique destinations from packages
    const destinations = [...new Set(packages.map(pkg => pkg.destination))].map(dest => ({
      id: dest.toLowerCase().replace(/\s+/g, '-'),
      name: dest,
      description: `Explore ${dest} with our curated tour packages`,
      image: packages.find(pkg => pkg.destination === dest)?.image || '/images/default-destination.jpg'
    }));
    return destinations;
  } catch (error) {
    console.error('Error getting destinations:', error);
    throw error;
  }
};

// Prefetch data for common routes
export const prefetchCommonData = async () => {
  try {
    // Prefetch commonly used data
    const endpoints = [
      '/api/packages'  // Only use the main packages endpoint that exists
    ];
    
    await batchFetch(endpoints);
  } catch (error) {
    console.error('Error prefetching common data:', error);
    // Don't throw the error as this is a background operation
  }
};

// Clear cache for specific endpoint
export const clearCache = (endpoint) => {
  for (const key of cache.keys()) {
    if (key.startsWith(endpoint)) {
      cache.delete(key);
    }
  }
};

// Batch fetch multiple endpoints
export const batchFetch = async (endpoints) => {
  try {
    const results = await Promise.all(
      endpoints.map((endpoint) => fetchData(endpoint))
    );
    return results;
  } catch (error) {
    console.error('Error in batch fetch:', error);
    throw error;
  }
};

// Fetch with retry logic
export const fetchWithRetry = async (endpoint, params = {}, maxRetries = 3) => {
  let retries = 0;
  
  while (retries < maxRetries) {
    try {
      return await fetchData(endpoint, params);
    } catch (error) {
      retries++;
      if (retries === maxRetries) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * retries));
    }
  }
};

// Export the API instance for direct use
export default api; 