"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaUsers,
  FaStar,
  FaHeart,
  FaMountain,
  FaRoute,
  FaCamera,
  FaArrowRight,
  FaBolt,
  FaFire,
  FaCity,
  FaUmbrellaBeach,
  FaTree,
  FaLandmark,
} from "react-icons/fa"

const cityPackages = [
  {
    name: "Manali",
    icon: <FaMountain className="text-2xl" />,
    description: "The adventure capital of Himachal, famous for snow-capped peaks, paragliding, and river rafting.",
    packages: [
      { title: "Snow Trek", price: "₹5,999", duration: "3 Days", highlight: "Solang Valley" },
      { title: "River Rafting", price: "₹3,499", duration: "2 Days", highlight: "Beas River" },
    ],
  },
  {
    name: "Goa",
    icon: <FaUmbrellaBeach className="text-2xl" />,
    description: "India's party paradise, known for its golden beaches, vibrant nightlife, and water sports.",
    packages: [
      { title: "Beach Party", price: "₹4,999", duration: "2 Days", highlight: "Baga Beach" },
      { title: "Scuba Diving", price: "₹6,499", duration: "3 Days", highlight: "Grand Island" },
    ],
  },
  {
    name: "Rishikesh",
    icon: <FaLandmark className="text-2xl" />,
    description: "Yoga capital of the world, with thrilling white-water rafting and spiritual vibes.",
    packages: [
      { title: "Yoga Retreat", price: "₹3,999", duration: "2 Days", highlight: "Ganga Ghat" },
      { title: "Rafting Adventure", price: "₹4,499", duration: "2 Days", highlight: "Ganga River" },
    ],
  },
  {
    name: "Jaipur",
    icon: <FaCity className="text-2xl" />,
    description: "The Pink City, rich in royal heritage, palaces, and vibrant bazaars.",
    packages: [
      { title: "Royal Heritage Tour", price: "₹5,499", duration: "2 Days", highlight: "Amber Fort" },
      { title: "Food Walk", price: "₹2,999", duration: "1 Day", highlight: "Old City" },
    ],
  },
  {
    name: "Ooty",
    icon: <FaTree className="text-2xl" />,
    description: "Queen of the Nilgiris, a hill station with lush tea gardens and cool weather.",
    packages: [
      { title: "Tea Garden Stay", price: "₹4,299", duration: "2 Days", highlight: "Doddabetta Peak" },
      { title: "Nature Trails", price: "₹3,799", duration: "2 Days", highlight: "Botanical Gardens" },
    ],
  },
]

const WeekendTrips = () => {
  const [likedTrips, setLikedTrips] = useState(new Set())
  const [activeFilter, setActiveFilter] = useState("all")
  const [activeCity, setActiveCity] = useState(0)

  const weekendTrips = [
    {
      id: 1,
      title: "Rishikesh Adrenaline Rush",
      location: "Rishikesh, Uttarakhand",
      duration: "2 Days",
      groupSize: "4-12 people",
      originalPrice: "₹6,999",
      price: "₹4,999",
      discount: "29% OFF",
      image:
        "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      activities: ["White Water Rafting", "Cliff Jumping", "Riverside Camping"],
      rating: 4.8,
      reviews: 234,
      nextDeparture: "This Weekend",
      badge: "Extreme",
      difficulty: "High",
      category: "adventure",
      intensity: "extreme",
    },
    {
      id: 2,
      title: "Manali Snow Escape",
      location: "Manali, Himachal Pradesh",
      duration: "3 Days",
      groupSize: "4-12 people",
      originalPrice: "₹8,999",
      price: "₹6,999",
      discount: "22% OFF",
      image:
        "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      activities: ["Snow Skiing", "Paragliding", "Mountain Trekking"],
      rating: 4.9,
      reviews: 189,
      nextDeparture: "Mar 16, 2024",
      badge: "Premium",
      difficulty: "Medium",
      category: "mountain",
      intensity: "moderate",
    },
    {
      id: 3,
      title: "Lonavala Monsoon Magic",
      location: "Lonavala, Maharashtra",
      duration: "2 Days",
      groupSize: "4-12 people",
      originalPrice: "₹5,999",
      price: "₹3,999",
      discount: "33% OFF",
      image:
        "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      activities: ["Waterfall Rappelling", "Cave Exploration", "Nature Photography"],
      rating: 4.6,
      reviews: 156,
      nextDeparture: "Mar 17, 2024",
      badge: "Value",
      difficulty: "Low",
      category: "nature",
      intensity: "easy",
    },
    {
      id: 4,
      title: "Coorg Coffee Trails",
      location: "Coorg, Karnataka",
      duration: "2 Days",
      groupSize: "4-12 people",
      originalPrice: "₹7,999",
      price: "₹5,999",
      discount: "25% OFF",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1520&q=80",
      activities: ["Plantation Tours", "Spice Walks", "Cultural Immersion"],
      rating: 4.7,
      reviews: 198,
      nextDeparture: "Mar 23, 2024",
      badge: "Cultural",
      difficulty: "Low",
      category: "cultural",
      intensity: "easy",
    },
  ]

  const filters = [
    { id: "all", name: "All Adventures", icon: <FaBolt />, color: "from-orange-500 to-red-600" },
    { id: "adventure", name: "Extreme", icon: <FaFire />, color: "from-red-500 to-orange-500" },
    { id: "mountain", name: "Mountains", icon: <FaMountain />, color: "from-blue-500 to-cyan-500" },
    { id: "nature", name: "Nature", icon: <FaCamera />, color: "from-green-500 to-emerald-500" },
    { id: "cultural", name: "Cultural", icon: <FaRoute />, color: "from-amber-500 to-yellow-500" },
  ]

  const filteredTrips =
    activeFilter === "all" ? weekendTrips : weekendTrips.filter((trip) => trip.category === activeFilter)

  const toggleLike = (tripId) => {
    setLikedTrips((prev) => {
      const newLiked = new Set(prev)
      if (newLiked.has(tripId)) {
        newLiked.delete(tripId)
      } else {
        newLiked.add(tripId)
      }
      return newLiked
    })
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Low":
        return "bg-green-100 text-green-700 border-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "High":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {/* Hero Section - Clean, Professional, Two-Column Layout */}
      <div className="relative bg-gradient-to-br from-[#e0f2fe] via-[#f1f5f9] to-[#fdf6e3] pb-16 pt-10">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left: Text & Actions */}
          <div className="flex-1 max-w-xl">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-full text-base font-semibold shadow-lg">
                <FaBolt className="text-lg" /> Weekend Adrenaline
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-4">
              Weekend{" "}
              <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Escapes
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              Break free from routine with electrifying weekend adventures designed for thrill-seekers and nature lovers. Your perfect escape is just 48 hours away.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold text-sm">
                <FaMountain className="text-base" /> Adventure Ready
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full font-semibold text-sm">
                <FaRoute className="text-base" /> Quick Getaways
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition">
                Explore Adventures
              </button>
              <button className="px-8 py-4 border-2 border-blue-500 text-blue-600 rounded-xl font-bold text-lg bg-white hover:bg-blue-50 transition">
                Quick Booking
              </button>
            </div>
          </div>
          {/* Right: Featured Card */}
          <div className="flex-1 flex justify-center">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 max-w-xs w-full overflow-hidden">
              <div className="relative h-48 w-full">
                <img
                  src="https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80"
                  alt="Rishikesh Adrenaline Rush"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-bold shadow-lg">
                    Extreme
                  </span>
                  <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg">
                    29% OFF
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h4 className="text-lg font-bold text-gray-900 mb-1">Rishikesh Adrenaline Rush</h4>
                <div className="flex items-center text-gray-600 text-sm mb-2">
                  <span className="mr-2">Rishikesh, Uttarakhand</span>
                  <span>• 2 Days</span>
                  <span className="ml-2">• 4-12 people</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium border border-blue-100">
                    White Water Rafting
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium border border-blue-100">
                    Cliff Jumping
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-blue-600">₹4,999</span>
                  <span className="text-sm text-gray-400 line-through">₹6,999</span>
                </div>
                <div className="flex items-center gap-1 text-yellow-500 mb-2">
                  {[...Array(5)].map((_, idx) => (
                    <FaStar key={idx} className={`text-xs ${idx < 5 ? '' : 'text-gray-300'}`} />
                  ))}
                  <span className="text-gray-700 font-semibold ml-2">4.8</span>
                  <span className="text-gray-400">(234)</span>
                </div>
                <button className="mt-2 w-full py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl font-bold shadow hover:shadow-lg transition">
                  Book This Adventure
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* City Carousel Tabs Section - Polished */}
      <div className="w-full bg-gradient-to-r from-orange-400 via-yellow-200 to-black py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 text-center tracking-tight drop-shadow">Explore Cities</h2>
          <div className="flex overflow-x-auto gap-4 pb-6 snap-x snap-mandatory justify-center">
            {cityPackages.map((city, idx) => (
              <button
                key={city.name}
                onClick={() => setActiveCity(idx)}
                className={`flex flex-col items-center min-w-[120px] px-4 py-3 rounded-full transition-all duration-200 snap-center shadow font-semibold text-base
                  ${activeCity === idx
                    ? 'bg-white text-orange-600 shadow-lg scale-105'
                    : 'bg-white/30 text-white hover:bg-white/60 hover:text-orange-600'
                  }`}
              >
                <span>{city.icon}</span>
                <span className="font-bold mt-2">{city.name}</span>
              </button>
            ))}
          </div>
          {/* City Data as Cards - Polished, no white bg, no heading/desc */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {cityPackages[activeCity].packages.map((pkg, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col hover:scale-[1.025] hover:shadow-2xl transition-transform duration-300">
                {/* Image and Badges */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={pkg.image || '/placeholder.svg'}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full text-xs font-bold shadow-lg">
                      {pkg.badge}
                    </span>
                    <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg">
                      {pkg.discount}
                    </span>
                  </div>
                </div>
                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{pkg.title}</h4>
                  <div className="flex items-center text-gray-600 text-sm mb-2">
                    <span className="mr-2">{pkg.location}</span>
                    <span>• {pkg.duration}</span>
                    <span className="ml-2">• {pkg.groupSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {pkg.activities && pkg.activities.map((act, idx) => (
                      <span key={idx} className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-medium border border-orange-100">
                        {act}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-orange-600">{pkg.price}</span>
                    <span className="text-sm text-gray-400 line-through">{pkg.originalPrice}</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 mb-2">
                    {[...Array(5)].map((_, idx) => (
                      <FaStar key={idx} className={`text-xs ${idx < Math.round(pkg.rating) ? '' : 'text-gray-300'}`} />
                    ))}
                    <span className="text-gray-700 font-semibold ml-2">{pkg.rating}</span>
                    <span className="text-gray-400">({pkg.reviews})</span>
                  </div>
                  <button className="mt-auto w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-bold shadow hover:shadow-lg transition">
                    Book This Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Title and Filter Buttons - Polished */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-extrabold text-center mb-10">
            <span className="text-gray-900">Choose Your </span>
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Adventure</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter, index) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-3 px-8 py-3 rounded-full font-bold transition-all duration-300 shadow
                  ${activeFilter === filter.id
                    ? `bg-gradient-to-r ${filter.color} text-white shadow-lg`
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
              >
                <span className="text-xl">{filter.icon}</span>
                <span>{filter.name}</span>
              </button>
            ))}
          </div>

          {/* Cards Grid - Polished */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {filteredTrips.map((trip, index) => (
              <div
                key={trip.id}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:scale-[1.025]"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={trip.image || "/placeholder.svg"}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-bold border border-white/30">
                      {trip.badge}
                    </span>
                  </div>
                  <div className="absolute top-6 right-6 flex gap-3">
                    <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-bold">
                      {trip.discount}
                    </span>
                    <button
                      onClick={() => toggleLike(trip.id)}
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                      <FaHeart className={`text-lg ${likedTrips.has(trip.id) ? "text-red-500" : "text-white"}`} />
                    </button>
                  </div>
                  <div
                    className={`absolute top-20 right-6 px-3 py-1 rounded-full text-sm font-semibold border ${getDifficultyColor(trip.difficulty)}`}
                  >
                    {trip.difficulty} Intensity
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-3xl font-black text-white mb-2">{trip.title}</h3>
                    <div className="flex items-center text-white/90 mb-4">
                      <FaMapMarkerAlt className="mr-2" />
                      <span className="text-lg">{trip.location}</span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-6 text-sm text-white/80">
                        <div className="flex items-center gap-2">
                          <FaClock />
                          <span>{trip.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FaUsers />
                          <span>{trip.groupSize}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={`text-sm ${i < Math.floor(trip.rating) ? "" : "text-gray-400"}`}
                            />
                          ))}
                        </div>
                        <span className="text-white font-bold">{trip.rating}</span>
                        <span className="text-white/70">({trip.reviews})</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Card Content */}
                <div className="p-8">
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-800 mb-3 text-lg">Adventure Highlights</h4>
                    <div className="flex flex-wrap gap-2">
                      {trip.activities.map((activity, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 rounded-full text-sm font-medium border border-cyan-100"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl font-black text-gray-900">{trip.price}</span>
                        <span className="text-lg text-gray-500 line-through">{trip.originalPrice}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaCalendarAlt />
                        <span>Next: {trip.nextDeparture}</span>
                      </div>
                    </div>
                    <button
                      className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                    >
                      Book Now
                      <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="py-24 bg-gradient-to-br from-gray-900 via-orange-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"></div>
            <div className="absolute top-10 left-10 w-2 h-2 bg-white/20 rounded-full"></div>
            <div className="absolute top-20 left-32 w-1 h-1 bg-white/15 rounded-full"></div>
            <div className="absolute top-32 left-16 w-1.5 h-1.5 bg-white/10 rounded-full"></div>
            <div className="absolute top-16 right-20 w-2 h-2 bg-white/20 rounded-full"></div>
            <div className="absolute top-40 right-32 w-1 h-1 bg-white/15 rounded-full"></div>
            <div className="absolute bottom-20 left-24 w-1.5 h-1.5 bg-white/10 rounded-full"></div>
            <div className="absolute bottom-32 right-16 w-2 h-2 bg-white/20 rounded-full"></div>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Weekend Warriors
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Choose Us
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We specialize in maximizing your weekend with perfectly timed adventures that recharge your soul.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaCalendarAlt className="text-5xl text-cyan-400" />,
                title: "Perfect Timing",
                description:
                  "Meticulously planned 48-hour experiences that maximize every moment of your weekend escape.",
                stats: "2-3 Days",
                label: "Optimal Duration",
              },
              {
                icon: <FaUsers className="text-5xl text-blue-400" />,
                title: "Adventure Community",
                description:
                  "Connect with like-minded thrill-seekers and build lasting friendships through shared adventures.",
                stats: "10K+",
                label: "Happy Adventurers",
              },
              {
                icon: <FaMapMarkerAlt className="text-5xl text-purple-400" />,
                title: "Curated Destinations",
                description:
                  "Handpicked locations within driving distance, ensuring maximum adventure with minimal travel time.",
                stats: "50+",
                label: "Epic Locations",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative"
              >
                <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 h-full">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed mb-6">{feature.description}</p>

                    <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl p-4 border border-cyan-500/30">
                      <div className="text-3xl font-black text-white mb-1">{feature.stats}</div>
                      <div className="text-cyan-400 text-sm font-semibold">{feature.label}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-50 to-blue-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Your Next Adventure
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
                Starts This Weekend
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Don't let another weekend slip by. Join thousands of adventurers who've discovered the perfect balance of
              thrill and relaxation.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-12 py-6 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl font-bold text-xl shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 flex items-center justify-center gap-4 mx-auto"
            >
              Book Your Weekend Adventure
              <FaArrowRight className="group-hover:translate-x-1 transition-transform text-lg" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default WeekendTrips
