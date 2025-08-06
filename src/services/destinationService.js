import api from '../config/axios';

export const destinationService = {
  // Get all destinations
  getAllDestinations: async () => {
    try {
      const response = await api.get('/destinations');
      return response.data;
    } catch (error) {
      console.error('Error fetching destinations:', error);
      throw error;
    }
  },

  // Get destinations by category
  getDestinationsByCategory: async (category) => {
    try {
      const response = await api.get(`/destinations/category/${category}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching destinations by category:', error);
      throw error;
    }
  },

  // Get destination details by ID
  getDestinationById: async (id) => {
    try {
      const response = await api.get(`/destinations/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching destination details:', error);
      throw error;
    }
  }
}; 