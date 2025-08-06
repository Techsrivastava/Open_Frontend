"use client"

import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import TestimonialSection from "../../components/Testomonial/TestomonialSection"
import TravelListingPage from "../../components/TravelListingPage/TravelListingPage"
import TreksLayout from "../../components/TrekOverview/TrekOverview"
import ImageCarousel from "../../components/📌Carousel/CardCarousel"
import { Link } from "react-router-dom"

const Backpacking = () => {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Add cache key
  const cacheKey = 'backpacking_packages'

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        // Check cache first
        const cachedData = localStorage.getItem(cacheKey);
        if (cachedData) {
          const { data, timestamp } = JSON.parse(cachedData);
          // Use cache if it's less than 5 minutes old
          if (Date.now() - timestamp < 5 * 60 * 1000) {
            setPackages(data);
            setLoading(false);
            return;
          }
        }
        const response = await fetch("https://openbacken-production.up.railway.app/api/packages?limit=1000");
        const data = await response.json();
  
        if (!data?.data) {
          throw new Error("No package data found");
        }
  
        const filteredPackages = data.data.filter(pkg => {
          const cat = typeof pkg.category === "string"
            ? pkg.category
            : pkg.category?.name || "";
          return cat.trim().toLowerCase().replace(/\s+/g, ' ') === "backpacking trips";
        });

        if (filteredPackages.length === 0) {
          throw new Error("No backpacking packages found");
        }
  
        // Cache the filtered results
        localStorage.setItem(cacheKey, JSON.stringify({
          data: filteredPackages,
          timestamp: Date.now()
        }));

        setPackages(filteredPackages);
      } catch (error) {
        console.error("Error fetching packages:", error);
        setError(error.message || "Failed to fetch packages. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
  
    fetchPackages();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-8">
            {/* Header skeleton */}
            <div className="h-8 bg-gray-200 rounded w-1/4 mx-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            {/* Cards skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="h-48 bg-gray-200"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md mx-auto">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-[#0E2D33] text-white rounded-md hover:bg-[#FF8C00] transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <TreksLayout category="backpacking-trips" />
      <TravelListingPage initialPackages={packages} />
      <ImageCarousel />
      <TestimonialSection />
    </div>
  )
}

export default Backpacking 