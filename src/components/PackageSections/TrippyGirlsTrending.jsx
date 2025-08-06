import React, { useEffect, useState, useRef } from 'react';
import { packageSections } from '../../services/api';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';


const TrippyGirlsTrending = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // Add cache key
  const cacheKey = 'TrippyGirlsTrendingPackages';
    useEffect(() => {
    const fetchGirlsOnly = async () => {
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

        const response = await fetch("https://openbacken-production.up.railway.app/api/packages");
        const data = await response.json();

        if (!data?.data) {
          throw new Error("No package data found");
        }

        const filteredPackages = data.data.filter(
          (pkg) => pkg?.category?.name?.toLowerCase() === "girls only trip"
        );

        if (filteredPackages.length === 0) {
          throw new Error("No spiritual packages found");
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

    fetchGirlsOnly();
  }, []);

  if (loading) return null;
  if (error) return <div className="py-10 text-center text-red-500">{error}</div>;
  if (!packages.length) return <div className="py-10 text-center text-gray-500">No trending packages found.</div>;

  return (  
    <div className="w-full flex flex-col items-start py-7 mb-6 px-4 sm:px-5 lg:px-24 relative bg-white rounded-xl shadow-lg">
      <div className="flex justify-between items-center w-full mb-6">
        <div>
          <p className="text-md text-[#0E2D33] font-medium mb-1">TRENDING</p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Trippy Girls Trending Packages</h2>
        </div>
     
      </div>
      <div className="relative w-full max-w-7xl mx-auto">
       
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            320: { slidesPerView: 1.1, spaceBetween: 15 },
            480: { slidesPerView: 1.5, spaceBetween: 15 },
            640: { slidesPerView: 2.1, spaceBetween: 20 },
            768: { slidesPerView: 2.5, spaceBetween: 20 },
            1024: { slidesPerView: 3.1, spaceBetween: 20 },
            1280: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="w-full py-4"
        >
          {packages.map((pkg) => (
            <SwiperSlide key={pkg._id}>
              <Link to={`/packages/${pkg.slug}`} className="block group">
                <div className="relative h-[260px] md:h-[320px] rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300">
                  <img
                    src={pkg.images?.cardImage || pkg.images?.gallery?.[0] || 'https://via.placeholder.com/400x300'}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0E2D33] text-white px-3 py-1 text-xs rounded shadow">Trending</div>
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                    <h3 className="text-lg font-semibold mb-1 line-clamp-1">{pkg.name}</h3>
                    <p className="text-sm text-gray-200 line-clamp-1">{pkg.location}</p>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-b-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{pkg.duration}</span>
                    <span className="text-sm text-gray-600">{pkg.category?.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#0E2D33]">{pkg.offerPrice?.toLocaleString('en-IN')}</span>
                    {pkg.originalPrice > pkg.offerPrice && (
                      <span className="text-sm text-gray-500 line-through">₹{pkg.originalPrice?.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    
     
    </div>
  );
};

export default TrippyGirlsTrending; 