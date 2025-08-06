"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaMountain, FaHiking, FaCampground, FaWater, FaSnowflake, FaArrowRight, FaStar, FaUsers, FaMapMarkedAlt, FaCompass, FaRoute, FaCamera } from "react-icons/fa"

const Adventure = () => {
  const [activeTab, setActiveTab] = useState("all")
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const adventureTypes = [
    {
      id: 1,
      title: "Mountain Adventures",
      icon: <FaMountain className="text-3xl" />,
      description: "Experience the thrill of high-altitude adventures with our expert guides.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      category: "mountain",
      rating: 4.9,
      reviews: 128,
      duration: "3-7 days",
      difficulty: "Challenging",
      highlights: ["Summit Views", "Rock Climbing", "Camping"]
    },
    {
      id: 2,
      title: "Trekking Expeditions",
      icon: <FaHiking className="text-3xl" />,
      description: "Discover hidden trails and breathtaking landscapes on our guided treks.",
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      category: "trekking",
      rating: 4.8,
      reviews: 156,
      duration: "2-5 days",
      difficulty: "Moderate",
      highlights: ["Scenic Trails", "Wildlife", "Photography"]
    },
    {
      id: 3,
      title: "Camping Adventures",
      icon: <FaCampground className="text-3xl" />,
      description: "Sleep under the stars and connect with nature in our camping experiences.",
      image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      category: "camping",
      rating: 4.7,
      reviews: 98,
      duration: "1-3 days",
      difficulty: "Easy",
      highlights: ["Stargazing", "Bonfire", "BBQ"]
    },
    {
      id: 4,
      title: "Water Adventures",
      icon: <FaWater className="text-3xl" />,
      description: "Dive into exciting water sports and river adventures.",
      image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      category: "water",
      rating: 4.9,
      reviews: 112,
      duration: "1-2 days",
      difficulty: "Moderate",
      highlights: ["Rafting", "Kayaking", "Swimming"]
    },
    {
      id: 5,
      title: "Winter Adventures",
      icon: <FaSnowflake className="text-3xl" />,
      description: "Experience the magic of winter sports and snow adventures.",
      image: "https://images.unsplash.com/photo-1483721310020-03333e577078?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80",
      category: "winter",
      rating: 4.8,
      reviews: 87,
      duration: "2-4 days",
      difficulty: "Challenging",
      highlights: ["Skiing", "Snowboarding", "Ice Climbing"]
    }
  ]

  const filteredAdventures = activeTab === "all" 
    ? adventureTypes 
    : adventureTypes.filter(adventure => adventure.category === activeTab)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section with Dynamic Background */}
      <div className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          </video>
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.h1 
              className="text-6xl md:text-7xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-[#0E2D33]">Adventure</span> Awaits
            </motion.h1>
            <motion.p 
              className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Discover thrilling adventures and create unforgettable memories with Open Door Expeditions
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(254, 94, 0, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[#0E2D33] text-white rounded-full font-bold text-lg hover:bg-[#FF8744] transition-all duration-300 flex items-center justify-center mx-auto space-x-2"
              >
                <span>Start Your Journey</span>
                <FaArrowRight />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent" />
      </div>

      {/* Category Tabs with 3D Effect */}
      <div className="container mx-auto px-4 -mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-gray-700"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {["all", "mountain", "trekking", "camping", "water", "winter"].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[#0E2D33] text-white shadow-lg shadow-[#0E2D33]/30"
                    : "bg-gray-700/50 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Adventure Cards Grid with 3D Effect */}
      <div className="container mx-auto px-4 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredAdventures.map((adventure) => (
              <motion.div
                key={adventure.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ 
                  y: -10,
                  rotateX: 5,
                  rotateY: 5,
                  transition: { duration: 0.2 }
                }}
                onHoverStart={() => setHoveredCard(adventure.id)}
                onHoverEnd={() => setHoveredCard(null)}
                className="bg-gray-800/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl border border-gray-700 transition-all duration-300"
                style={{
                  transformStyle: "preserve-3d",
                  perspective: "1000px"
                }}
              >
                <div className="relative h-72">
                  <img
                    src={adventure.image}
                    alt={adventure.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center space-x-2">
                      <div className="text-[#0E2D33]">{adventure.icon}</div>
                      <h3 className="text-2xl font-bold">{adventure.title}</h3>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#0E2D33] text-white rounded-full text-sm font-medium">
                      {adventure.difficulty}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-300 mb-4">{adventure.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <FaStar className="text-yellow-400" />
                      <span className="font-semibold text-white">{adventure.rating}</span>
                      <span className="text-gray-400">({adventure.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaMapMarkedAlt className="text-[#0E2D33]" />
                      <span className="text-gray-300">{adventure.duration}</span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="text-white font-semibold mb-2">Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {adventure.highlights.map((highlight, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(254, 94, 0, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-3 bg-[#0E2D33] text-white rounded-xl hover:bg-[#FF8744] transition-all duration-300 font-medium flex items-center justify-center space-x-2"
                  >
                    <span>Explore Adventure</span>
                    <FaArrowRight />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Why Choose Us Section with 3D Cards */}
      <div className="bg-gradient-to-b from-gray-900 to-gray-800 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose Our Adventures?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Experience the perfect blend of adventure, safety, and unforgettable memories
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaCompass className="text-3xl" />,
                title: "Expert Guides",
                description: "Our experienced guides ensure your safety and provide valuable insights"
              },
              {
                icon: <FaRoute className="text-3xl" />,
                title: "Unique Routes",
                description: "Discover hidden gems and off-the-beaten-path adventures"
              },
              {
                icon: <FaCamera className="text-3xl" />,
                title: "Photo Memories",
                description: "Professional photography to capture your adventure moments"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -5,
                  rotateX: 5,
                  rotateY: 5,
                  transition: { duration: 0.2 }
                }}
                className="bg-gray-800/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700 hover:shadow-[#0E2D33]/20 transition-all duration-300"
                style={{
                  transformStyle: "preserve-3d",
                  perspective: "1000px"
                }}
              >
                <div className="w-20 h-20 bg-[#0E2D33]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="text-[#0E2D33]">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-center">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section with Dynamic Background */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E2D33]/90 to-[#FF8744]/90" />
          </div>
          <div className="relative z-10 p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-6">Ready for an Adventure?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join us on an unforgettable journey and experience the thrill of adventure
            </p>
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(255, 255, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-white text-[#0E2D33] rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300"
            >
              Book Your Adventure
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Adventure 