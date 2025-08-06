import API from '../utils/api';

// Cache for storing fetched data
const dataCache = {
  packages: null,
  lastFetchTime: null,
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
  retryCount: 0,
  MAX_RETRIES: 3
};

export const dataService = {
  // Get all packages with caching and retry logic
  async getPackages() {
    const now = Date.now();
    
    // Return cached data if it exists and is not expired
    if (dataCache.packages && dataCache.lastFetchTime && 
        (now - dataCache.lastFetchTime) < dataCache.CACHE_DURATION) {
      return dataCache.packages;
    }

    try {
      const response = await API.get('/api/packages');
      const packages = response.data.data;
      
      // Update cache
      dataCache.packages = packages;
      dataCache.lastFetchTime = now;
      dataCache.retryCount = 0; // Reset retry count on success
      
      return packages;
    } catch (error) {
      // If we have cached data and retries are exhausted, return cached data
      if (dataCache.packages && dataCache.retryCount >= dataCache.MAX_RETRIES) {
        console.warn('Using cached data after multiple retries');
        return dataCache.packages;
      }

      // If we have cached data and it's not too old, return it
      if (dataCache.packages && (now - dataCache.lastFetchTime) < (dataCache.CACHE_DURATION * 2)) {
        console.warn('Using cached data after error');
        return dataCache.packages;
      }

      // Increment retry count
      dataCache.retryCount++;

      // If we haven't exceeded max retries, try again
      if (dataCache.retryCount < dataCache.MAX_RETRIES) {
        console.warn(`Retrying fetch (attempt ${dataCache.retryCount})`);
        return this.getPackages();
      }

      throw error;
    }
  },

  // Get cached packages without making API call
  getCachedPackages() {
    const now = Date.now();
    if (dataCache.packages && dataCache.lastFetchTime && 
        (now - dataCache.lastFetchTime) < (dataCache.CACHE_DURATION * 2)) {
      return dataCache.packages;
    }
    return null;
  },

  // Get packages by category with error handling
  async getPackagesByCategory(category) {
    try {
      const packages = await this.getPackages();
      return packages.filter(pkg => 
        pkg.category?.name?.toLowerCase() === category.toLowerCase()
      );
    } catch (error) {
      // If we have cached data, try to filter it
      const cachedPackages = this.getCachedPackages();
      if (cachedPackages) {
        console.warn('Filtering cached data after error');
        return cachedPackages.filter(pkg => 
          pkg.category?.name?.toLowerCase() === category.toLowerCase()
        );
      }
      throw error;
    }
  },

  // Clear cache
  clearCache() {
    dataCache.packages = null;
    dataCache.lastFetchTime = null;
    dataCache.retryCount = 0;
  }
}; 