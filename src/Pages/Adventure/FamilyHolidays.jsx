"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  FaUsers,
  FaUtensils,
  FaSwimmer,
  FaChild,
  FaStar,
  FaHeart,
  FaMapMarkerAlt,
  FaClock,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa"

const FamilyHolidays = () => {
  const [likedTrips, setLikedTrips] = useState(new Set())

  const familyTrips = [
    {
      id: 1,
      title: "Munnar Tea Estate Retreat",
      location: "Munnar, Kerala",
      duration: "4 Days",
      groupSize: "2-6 people",
      originalPrice: "₹29,999",
      price: "₹24,999",
      discount: "17% OFF",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1520&q=80",
      amenities: ["Luxury Villas", "Infinity Pool", "Kids Adventure Zone", "Spa & Wellness"],
      activities: ["Tea Plantation Safari", "Wildlife Spotting", "Waterfall Trekking"],
      rating: 4.8,
      reviews: 156,
      nextDeparture: "Mar 15, 2024",
      badge: "Premium",
      category: "luxury",
    },
    {
      id: 2,
      title: "Ooty Heritage Express",
      location: "Ooty, Tamil Nadu",
      duration: "3 Days",
      groupSize: "2-6 people",
      originalPrice: "₹24,999",
      price: "₹19,999",
      discount: "20% OFF",
      image:
        "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      amenities: ["Heritage Suites", "Private Gardens", "Game Rooms", "Fine Dining"],
      activities: ["Toy Train Journey", "Botanical Exploration", "Lake Adventures"],
      rating: 4.6,
      reviews: 89,
      nextDeparture: "Mar 20, 2024",
      badge: "Heritage",
      category: "heritage",
    },
    {
      id: 3,
      title: "Shimla Snow Paradise",
      location: "Shimla, Himachal Pradesh",
      duration: "5 Days",
      groupSize: "2-6 people",
      originalPrice: "₹34,999",
      price: "₹29,999",
      discount: "14% OFF",
      image:
        "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      amenities: ["Mountain Chalets", "Heated Pools", "Adventure Center", "Kids Snow Park"],
      activities: ["Snow Adventures", "Mall Road Shopping", "Temple Visits"],
      rating: 4.7,
      reviews: 134,
      nextDeparture: "Mar 25, 2024",
      badge: "Adventure",
      category: "adventure",
    },
    {
      id: 4,
      title: "Goa Coastal Luxury",
      location: "North Goa",
      duration: "4 Days",
      groupSize: "2-6 people",
      originalPrice: "₹32,999",
      price: "₹27,999",
      discount: "15% OFF",
      image:
        "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      amenities: ["Beachfront Villas", "Private Beach", "Water Sports", "Sunset Cruises"],
      activities: ["Beach Adventures", "Dolphin Encounters", "Cultural Tours"],
      rating: 4.9,
      reviews: 203,
      nextDeparture: "Mar 18, 2024",
      badge: "Bestseller",
      category: "beach",
    },
  ]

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

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {/* Hero Section - Matching Girls Only Trips Layout */}
      <div className="relative h-auto min-h-[500px] sm:min-h-[600px] lg:h-[700px] overflow-hidden bg-gradient-to-br from-blue-100 via-orange-50 to-purple-100">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center h-full py-8 lg:py-16">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left space-y-4 lg:space-y-8 max-w-lg mx-auto lg:mx-0"
            >
              {/* Badge */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full text-sm font-semibold shadow-lg w-[200px] justify-center">
                  ✨ Premium Family Experiences
                </span>
              </motion.div>

              {/* Main Heading */}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight">
                  <span className="text-gray-900">Family</span>
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-500 to-red-600">
                  Adventures
                </span>
              </h1>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-[400px] mx-auto lg:mx-0"
              >
                Curated luxury experiences that bring families closer together through extraordinary journeys across
                India's most breathtaking destinations.
              </motion.p>

              {/* Safety Badges */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-4 justify-center lg:justify-start"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <FaUsers className="text-orange-500 text-sm" />
                  </div>
                  <span className="text-gray-700 font-semibold text-sm">Family Focused</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaChild className="text-blue-500 text-sm" />
                </div>
                  <span className="text-gray-700 font-semibold text-sm">Kid-Friendly</span>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col gap-3 pt-2 items-center lg:items-start"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-bold text-base shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-[180px] h-12 max-w-[280px]"
                >
                  Explore Packages
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform text-sm" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 border-2 border-orange-300 text-orange-600 rounded-xl font-bold text-base hover:bg-orange-50 transition-all duration-300 w-full sm:w-[160px] h-12 max-w-[280px]"
                >
                  Quick Booking
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right Content - Carousel Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center lg:justify-end px-4 lg:px-0"
            >
              {/* Main Carousel Card */}
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 w-full max-w-[350px] sm:max-w-[400px]">
                <div className="relative h-[450px] sm:h-[500px] overflow-hidden">
                  {/* Hero Image */}
                  <div className="relative h-[200px] sm:h-[240px] overflow-hidden">
                    <img
                      src={familyTrips[0].image || "/placeholder.svg"}
                      alt={familyTrips[0].title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full text-xs font-bold shadow-lg">
                        {familyTrips[0].badge}
                      </span>
                      <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg">
                        {familyTrips[0].discount}
                          </span>
                        </div>

                    {/* Like Button */}
                    <button
                      onClick={() => toggleLike(familyTrips[0].id)}
                      className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors shadow-lg w-8 h-8 flex items-center justify-center"
                    >
                      <FaHeart
                        className={`text-sm ${likedTrips.has(familyTrips[0].id) ? "text-red-500" : "text-white"}`}
                      />
                    </button>

                    {/* Package Title Overlay */}
                        <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-lg font-bold mb-1 leading-tight">{familyTrips[0].title}</h3>
                      <div className="flex items-center text-sm opacity-90 mb-2">
                        <FaMapMarkerAlt className="mr-1 text-xs" />
                        <span className="text-sm">{familyTrips[0].location}</span>
                          </div>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1">
                          <FaClock className="text-xs" />
                          <span>{familyTrips[0].duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaUsers className="text-xs" />
                          <span>{familyTrips[0].groupSize}</span>
                      </div>
                        <div className="flex items-center gap-1">
                          <FaStar className="text-yellow-400 text-xs" />
                          <span className="font-semibold">{familyTrips[0].rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Package Details */}
                  <div className="p-6">
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm line-clamp-2">
                      Curated luxury experiences that bring families closer together through extraordinary journeys.
                    </p>

                    {/* Activity Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {familyTrips[0].amenities.slice(0, 2).map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-orange-50 to-red-50 text-orange-600 rounded-full text-xs font-medium border border-orange-100"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    {/* Pricing */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-2xl font-black text-gray-900 leading-none">{familyTrips[0].price}</div>
                        <div className="text-sm text-gray-500 line-through">{familyTrips[0].originalPrice}</div>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-bold text-sm hover:shadow-xl transition-all duration-300 h-11"
                    >
                      Book This Adventure
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Featured Packages Section with Creative Grid */}
      <div className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-pink-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
              Handpicked Destinations
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Extraordinary
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                Family Journeys
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Each destination is carefully selected to create magical moments that strengthen family bonds and create
              lifelong memories.
            </p>
          </motion.div>

          {/* Creative Package Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {familyTrips.map((trip, index) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group relative ${
                  index === 0
                    ? "lg:col-span-8"
                    : index === 1
                      ? "lg:col-span-4"
                      : index === 2
                        ? "lg:col-span-5"
                        : "lg:col-span-7"
                }`}
              >
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100">
                  <div className={`relative overflow-hidden ${index === 0 ? "h-96" : "h-80"}`}>
                    <img
                      src={trip.image || "/placeholder.svg"}
                      alt={trip.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Floating Elements */}
                    <div className="absolute top-6 left-6">
                      <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-semibold border border-white/30">
                        {trip.badge}
                      </span>
                    </div>

                    <div className="absolute top-6 right-6">
                      <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-bold">
                        {trip.discount}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleLike(trip.id)}
                      className="absolute top-20 right-6 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                      <FaHeart className={`text-lg ${likedTrips.has(trip.id) ? "text-red-500" : "text-white"}`} />
                    </button>

                    {/* Content Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="mb-4">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{trip.title}</h3>
                        <div className="flex items-center text-white/90 mb-3">
                          <FaMapMarkerAlt className="mr-2" />
                          <span className="text-lg">{trip.location}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-white/80">
                          <div className="flex items-center gap-1">
                            <FaClock />
                            <span>{trip.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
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
                          <span className="text-white font-semibold">{trip.rating}</span>
                          <span className="text-white/70">({trip.reviews})</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6">
                    {/* Amenities */}
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-800 mb-3">Premium Amenities</h4>
                      <div className="flex flex-wrap gap-2">
                        {trip.amenities.map((amenity, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gradient-to-r from-orange-50 to-pink-50 text-orange-600 rounded-full text-sm font-medium border border-orange-100"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Activities */}
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-800 mb-3">Signature Experiences</h4>
                      <div className="flex flex-wrap gap-2">
                        {trip.activities.map((activity, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 rounded-full text-sm font-medium border border-blue-100"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing and CTA */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-3xl font-black text-gray-900">{trip.price}</span>
                          <span className="text-lg text-gray-500 line-through">{trip.originalPrice}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FaCalendarAlt />
                          <span>Next: {trip.nextDeparture}</span>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                      >
                        Book Now
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us - Enhanced Creative Layout */}
      <div className="py-24 bg-gradient-to-br from-gray-900 via-orange-900 to-gray-900 relative overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fillRule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23FF6B35%22%20fillOpacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-block px-6 py-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-full text-orange-300 font-semibold mb-6 backdrop-blur-sm">
              ✨ Why Choose Open Door Expeditions
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Why Families
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                Choose Us
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We don't just plan trips, we craft extraordinary family experiences that create bonds and memories for a
              lifetime. Here's what makes us special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <FaChild className="text-6xl text-orange-400" />,
                title: "Kid-Centric Design",
                description:
                  "Every experience is designed with children in mind, ensuring fun, safety, and engagement for all ages.",
                features: ["Age-appropriate activities", "Safety-first approach", "Educational experiences"],
                stats: "100%",
                statsLabel: "Kid-Friendly",
                color: "from-orange-500/20 to-red-500/20",
                borderColor: "border-orange-500/30",
              },
              {
                icon: <FaUtensils className="text-6xl text-pink-400" />,
                title: "Culinary Adventures",
                description: "Discover local flavors with family-friendly dining experiences and cooking workshops.",
                features: ["Local cuisine tours", "Cooking classes", "Kid-friendly menus"],
                stats: "50+",
                statsLabel: "Local Dishes",
                color: "from-pink-500/20 to-orange-500/20",
                borderColor: "border-pink-500/30",
              },
              {
                icon: <FaSwimmer className="text-6xl text-blue-400" />,
                title: "Active Experiences",
                description:
                  "Engage in activities that bring families together through shared adventures and challenges.",
                features: ["Water sports", "Nature walks", "Adventure activities"],
                stats: "25+",
                statsLabel: "Activities",
                color: "from-blue-500/20 to-purple-500/20",
                borderColor: "border-blue-500/30",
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
                <div
                  className={`relative bg-gradient-to-br ${feature.color} backdrop-blur-sm rounded-3xl p-8 border ${feature.borderColor} hover:border-opacity-60 transition-all duration-500 h-full hover:transform hover:scale-105`}
                >
                  {/* Floating Stats Badge */}
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl px-4 py-2 shadow-lg">
                    <div className="text-lg font-black">{feature.stats}</div>
                    <div className="text-xs font-medium">{feature.statsLabel}</div>
                  </div>

                  <div className="mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed mb-6">{feature.description}</p>
                  </div>

                  <div className="space-y-3">
                    {feature.features.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * idx }}
                        className="flex items-center text-gray-300 group-hover:text-white transition-colors"
                      >
                        <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-400 rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                        <span className="font-medium">{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-red-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: "10,000+", label: "Happy Families", icon: "👨‍👩‍👧‍👦" },
              { number: "500+", label: "Destinations", icon: "🏔️" },
              { number: "15+", label: "Years Experience", icon: "⭐" },
              { number: "99%", label: "Satisfaction Rate", icon: "❤️" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-all duration-300 group"
              >
                <div className="text-3xl mb-2 group-hover:scale-125 transition-transform">{stat.icon}</div>
                <div className="text-3xl font-black text-white mb-1 group-hover:text-orange-400 transition-colors">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-pink-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Ready for Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                Family Adventure?
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Join thousands of families who have created unforgettable memories with our expertly crafted experiences.
              Your extraordinary journey starts here.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-10 py-5 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 flex items-center justify-center gap-3"
              >
                Start Planning Now
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 border-2 border-gray-300 text-gray-700 rounded-2xl font-bold text-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-300"
              >
                View All Packages
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default FamilyHolidays
