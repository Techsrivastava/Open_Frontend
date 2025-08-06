"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Autoplay } from "swiper/modules"
import { useEffect, useRef, useState, useCallback } from "react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { Link } from "react-router-dom"
import axios from "axios"

// Add typo/variant mapping for states and cities
const STATE_NAME_MAP = {
  "himanchal pardesh": "Himachal Pradesh",
  "himachal pradesh": "Himachal Pradesh",
  // Add more as needed
};
const CITY_NAME_MAP = {
  "manali": "Manali",
  // Add more as needed
};

const TravelthemeCard = () => {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const swiperRef = useRef(null)
  const [destinations, setDestinations] = useState([])
  const [error, setError] = useState(null)
  const [activeLevel, setActiveLevel] = useState("city")

  // Generate placeholder destinations for immediate rendering
  const placeholderDestinations = [
    {
      id: "placeholder-1",
      img: "https://via.placeholder.com/400x300?text=Uttarakhand",
      title: "Uttarakhand",
      path: "/destination/uttarakhand",
      packageCount: 5,
      packages: [],
    },
    {
      id: "placeholder-2",
      img: "https://via.placeholder.com/400x300?text=Himachal",
      title: "Himachal",
      path: "/destination/himachal",
      packageCount: 4,
      packages: [],
    },
    {
      id: "placeholder-3",
      img: "https://via.placeholder.com/400x300?text=Kashmir",
      title: "Kashmir",
      path: "/destination/kashmir",
      packageCount: 3,
      packages: [],
    },
    {
      id: "placeholder-4",
      img: "https://via.placeholder.com/400x300?text=Ladakh",
      title: "Ladakh",
      path: "/destination/ladakh",
      packageCount: 6,
      packages: [],
    },
    {
      id: "placeholder-5",
      img: "https://via.placeholder.com/400x300?text=Goa",
      title: "Goa",
      path: "/destination/goa",
      packageCount: 8,
      packages: [],
    },
    {
      id: "placeholder-6",
      img: "https://via.placeholder.com/400x300?text=Kerala",
      title: "Kerala",
      path: "/destination/kerala",
      packageCount: 7,
      packages: [],
    },
    {
      id: "placeholder-7",
      img: "https://via.placeholder.com/400x300?text=Rajasthan",
      title: "Rajasthan",
      path: "/destination/rajasthan",
      packageCount: 9,
      packages: [],
    },
    {
      id: "placeholder-8",
      img: "https://via.placeholder.com/400x300?text=Andaman",
      title: "Andaman",
      path: "/destination/andaman",
      packageCount: 4,
      packages: [],
    },
    {
      id: "placeholder-9",
      img: "https://via.placeholder.com/400x300?text=Sikkim",
      title: "Sikkim",
      path: "/destination/sikkim",
      packageCount: 3,
      packages: [],
    },
    {
      id: "placeholder-10",
      img: "https://via.placeholder.com/400x300?text=Meghalaya",
      title: "Meghalaya",
      path: "/destination/meghalaya",
      packageCount: 2,
      packages: [],
    },
    {
      id: "placeholder-11",
      img: "https://via.placeholder.com/400x300?text=Tamil+Nadu",
      title: "Tamil Nadu",
      path: "/destination/tamil-nadu",
      packageCount: 5,
      packages: [],
    },
    {
      id: "placeholder-12",
      img: "https://via.placeholder.com/400x300?text=Karnataka",
      title: "Karnataka",
      path: "/destination/karnataka",
      packageCount: 6,
      packages: [],
    },
    {
      id: "placeholder-13",
      img: "https://via.placeholder.com/400x300?text=Maharashtra",
      title: "Maharashtra",
      path: "/destination/maharashtra",
      packageCount: 7,
      packages: [],
    },
    {
      id: "placeholder-14",
      img: "https://via.placeholder.com/400x300?text=Gujarat",
      title: "Gujarat",
      path: "/destination/gujarat",
      packageCount: 4,
      packages: [],
    },
    {
      id: "placeholder-15",
      img: "https://via.placeholder.com/400x300?text=Odisha",
      title: "Odisha",
      path: "/destination/odisha",
      packageCount: 3,
      packages: [],
    },
  ]

  const fetchDestinations = useCallback(async () => {
    const cacheKey = "destinations"
    const cacheTimeKey = "destinations_time"
    const cacheDuration = 5 * 60 * 1000 // 5 minutes

    try {
      const cachedData = localStorage.getItem(cacheKey)
      const cachedTime = localStorage.getItem(cacheTimeKey)

      if (cachedData && cachedTime && Date.now() - cachedTime < cacheDuration) {
        const parsedData = JSON.parse(cachedData)
        if (Array.isArray(parsedData) && parsedData.length > 0) {
          setDestinations(parsedData)
          return
        }
      }
    } catch (err) {
      console.error("Error parsing cached data:", err)
    }

    try {
      const response = await axios.get("https://openbacken-production.up.railway.app/api/packages", {
        params: {
          _t: Date.now(),
        },
      })

      if (response.data && response.data.success && Array.isArray(response.data.data)) {
        const validPackages = response.data.data.filter(
          (pkg) => pkg && typeof pkg === "object" && pkg._id && pkg.name && pkg.state && pkg.city
        )

        // Group by state and city with typo mapping
        const destinationsMap = validPackages.reduce((acc, pkg) => {
          const rawState = pkg.state?.trim().toLowerCase() || "";
          const rawCity = pkg.city?.trim().toLowerCase() || "";

          const stateKey = STATE_NAME_MAP[rawState] || pkg.state?.trim() || "";
          const cityKey = CITY_NAME_MAP[rawCity] || pkg.city?.trim() || "";
          const stateKeyNormalized = stateKey.toLowerCase();
          const cityKeyNormalized = cityKey.toLowerCase();

          // State grouping
          if (!acc.states[stateKeyNormalized]) {
            acc.states[stateKeyNormalized] = {
              id: `state-${stateKeyNormalized}`,
              img: pkg.images?.gallery?.[0] || pkg.images?.cardImage || "https://via.placeholder.com/400x300",
              title: stateKey,
              path: `/destination/${stateKeyNormalized.replace(/\s+/g, '-')}`,
              packageCount: 1,
              packages: [pkg],
              type: "state"
            }
          } else {
            acc.states[stateKeyNormalized].packageCount++;
            acc.states[stateKeyNormalized].packages.push(pkg);
            if (pkg.images?.cardImage) {
              acc.states[stateKeyNormalized].img = pkg.images.cardImage;
            }
          }

          // City grouping
          if (!acc.cities[cityKeyNormalized]) {
            acc.cities[cityKeyNormalized] = {
              id: `city-${cityKeyNormalized}`,
              img: pkg.images?.gallery?.[0] || pkg.images?.cardImage || "https://via.placeholder.com/400x300",
              title: cityKey,
              // Fix: always use both state and city in the path, normalized
              path: `/destination/${stateKeyNormalized.replace(/\s+/g, '-')}/${cityKeyNormalized.replace(/\s+/g, '-')}`,
              packageCount: 1,
              packages: [pkg],
              type: "city",
              state: stateKey,
              city: cityKey
            }
          } else {
            acc.cities[cityKeyNormalized].packageCount++;
            acc.cities[cityKeyNormalized].packages.push(pkg);
            if (pkg.images?.cardImage) {
              acc.cities[cityKeyNormalized].img = pkg.images.cardImage;
            }
          }

          return acc;
        }, { states: {}, cities: {} });

        const stateDestinations = Object.values(destinationsMap.states);
        const cityDestinations = Object.values(destinationsMap.cities);
        setDestinations({ stateDestinations, cityDestinations });
      } else {
        throw new Error("Invalid response format")
      }
    } catch (err) {
      console.error("Error fetching destinations:", err)
      setError(err.message || "Failed to load destinations")
    }
  }, [])

  useEffect(() => {
    setDestinations({ stateDestinations: [], cityDestinations: [] })
    fetchDestinations()
    const refreshInterval = setInterval(fetchDestinations, 5 * 60 * 1000)
    return () => clearInterval(refreshInterval)
  }, [fetchDestinations])

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      const swiper = swiperRef.current.swiper
      swiper.params.navigation.prevEl = prevRef.current
      swiper.params.navigation.nextEl = nextRef.current
      swiper.navigation.init()
      swiper.navigation.update()
    }
  }, [])

  useEffect(() => {
    const allDestinations = activeLevel === "state" ? destinations.stateDestinations : destinations.cityDestinations;
    if (allDestinations && allDestinations.length > 0) {
      allDestinations.forEach((destination) => {
        if (destination.img) {
          const img = new Image()
          img.src = destination.img
        }
      })
    }
  }, [destinations, activeLevel])

  if (!destinations || !destinations.stateDestinations) {
    return null
  }

  const displayedDestinations = activeLevel === "state" ? destinations.stateDestinations : destinations.cityDestinations;

  return (
    <div id="gallery" className="w-full flex flex-col items-start px-4 py-6 md:px-24  relative">
      <div className="w-full py-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="relative">
            <p className="text-md text-gray-500 tracking-widest">DESTINATIONS</p>
            <h2 className="text-[1.5rem] md:text-[2rem] font-bold text-black inline-block relative">
              Explore Our Travel Destinations
            </h2>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex space-x-2">
          <button
              onClick={() => setActiveLevel("city")}
              className={`px-4 py-2 rounded-md text-sm transition-all ${
                activeLevel === "city" 
                  ? "bg-[#0E2D33] text-white" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Cities
            </button>
            <button
              onClick={() => setActiveLevel("state")}
              className={`px-4 py-2 rounded-md text-sm transition-all ${
                activeLevel === "state" 
                  ? "bg-[#0E2D33] text-white" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              States
            </button>
          
          </div>
          <div className="flex space-x-2 md:space-x-3">
            <button
              ref={prevRef}
              className="md:w-10 md:h-10 w-8 h-8 md:text-2xl pb-1 font-bold bg-[#0E2D33] rounded-full flex items-center justify-center shadow-lg text-white transition-all duration-300 z-10 hover:bg-[#FF8744] hover:scale-110 hover:shadow-xl"
            >
              ←
            </button>
            <button
              ref={nextRef}
              className="md:w-10 md:h-10 w-8 h-8 md:text-2xl pb-1 font-bold bg-[#0E2D33] rounded-full flex items-center justify-center shadow-lg text-white transition-all duration-300 z-10 hover:bg-[#FF8744] hover:scale-110 hover:shadow-xl"
            >
              →
            </button>
          </div>
        </div>
      </div>
      <div className="relative w-full py-4 max-w-7xl">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 10 },
            480: { slidesPerView: 3, spaceBetween: 15 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 20 },
            1280: { slidesPerView: 6, spaceBetween: 20 },
          }}
          className="w-full"
        >
          {displayedDestinations.map((destination) => (
            <SwiperSlide key={destination.id}>
              <Link
                to={destination.path}
                state={{ packages: destination.packages, city: destination.city, state: destination.state }}
                className="block text-center transition-transform duration-300 hover:scale-105"
              >
                <div className="destination-item flex flex-col items-center">
                  <div className="w-full aspect-square rounded-lg overflow-hidden shadow-md mb-2">
                    <img
                      src={destination.img || "https://via.placeholder.com/400x300"}
                      alt={destination.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <h3 className="text-center font-medium text-gray-800 mt-2">
                    {destination.title || "Unknown Destination"}
                  </h3>
                  {destination.type === "city" && (
                    <p className="text-sm text-gray-500">{destination.state}</p>
                  )}
                  <p className="text-sm text-[#0E2D33]">{destination.packageCount} Packages</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default TravelthemeCard
