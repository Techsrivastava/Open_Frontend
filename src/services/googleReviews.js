// src/services/googleReviews.js
// Usage: Set your Google API key and Place ID below. Use fetchGoogleReviews() to get reviews.
import api from '../config/axios';

const API_KEY = 'AIzaSyA84ETZGFuusJvcDFReo6oizxvddex5jgQ'; // Replace with your actual Google API key
const PLACE_ID = ' ChIJ4T4mpzYkooERMy1CW4q7qtY'; // Replace with your actual Google Place ID

// Dummy data to ensure the component is visible for styling even if the API fails in development
const dummyData = {
  rating: 5.0,
  user_ratings_total: 25,
  reviews: [
    {
      author_name: "Pooja Chaudhary",
      rating: 5,
      relative_time_description: "3 days ago",
      text: "Had a great trekking experience with their guidance. The team was very supportive...",
    },
    {
      author_name: "Dashmeet",
      rating: 5,
      relative_time_description: "3 days ago",
      text: "Recently went to naag tibba with Open Door Expeditions, they are so far the best in the game. From th...",
    },
    {
      author_name: "Manisha Prasad",
      rating: 5,
      relative_time_description: "3 days ago",
      text: "Had a wonderful experience with (Open Door Expeditions ) their guidance during entire journe...",
    },
    {
      author_name: "Vidhi Arora",
      rating: 5,
      relative_time_description: "3 days ago",
      text: "I got best experience with the best teamm. Really good.. Looking forward for more...",
    },
  ]
};

export const fetchGoogleReviews = async () => {
  try {
    const response = await api.get('/api/packages/google-reviews');
    // Check if the response has the expected structure
    if (response.data && Array.isArray(response.data.reviews)) {
      return response.data;
    }
    // Fallback for development if API fails or returns unexpected format
    if (import.meta.env.MODE !== 'production') {
      console.warn("API for Google Reviews failed or returned an unexpected format. Using dummy data for development.");
      return dummyData;
    }
    return null; // Return null in production if API fails
  } catch (error) {
    console.error("Error fetching Google reviews:", error);
    // Fallback for development if API fails
    if (import.meta.env.MODE !== 'production') {
      console.warn("API call for Google Reviews failed. Using dummy data for development.");
      return dummyData;
    }
    return null;
  }
}; 