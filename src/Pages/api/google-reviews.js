import axios from 'axios';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const API_KEY = 'AIzaSyA84ETZGFuusJvcDFReo6oizxvddex5jgQ'; // Use your actual Google API key
  const PLACE_ID = 'ChIJ4T4mpzYkooERMy1CW4q7qtY'; // Use your actual Place ID

  try {
    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/place/details/json',
      {
        params: {
          place_id: PLACE_ID,
          key: API_KEY,
          fields: 'reviews,rating,name',
        },
      }
    );
    const reviews = response.data.result?.reviews || [];
    res.status(200).json({ reviews });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Google reviews' });
  }
} 