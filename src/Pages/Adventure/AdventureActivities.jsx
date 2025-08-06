"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaWater,
  FaMountain,
  FaCampground,
  FaHiking,
  FaSnowflake,
  FaStar,
  FaArrowRight,
  FaMedal,
  FaFire,
  FaBolt,
  FaUsers,
  FaCompass,
  FaQuoteLeft,
  FaHeart,
  FaClock,
} from "react-icons/fa"

const activities = [
  {
    id: 1,
    title: "River Rafting",
    icon: <FaWater className="text-2xl text-blue-400" />,
    description: "Experience the thrill of white water rafting in the mighty rivers of India.",
    difficulty: "Moderate",
    duration: "2-3 hours",
    originalPrice: "₹2,000",
    price: "₹1,500",
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
    rating: 4.8,
    reviews: 234,
  },
  {
    id: 2,
    title: "Rock Climbing",
    icon: <FaMountain className="text-2xl text-gray-500" />,
    description: "Challenge yourself with our guided rock climbing sessions.",
    difficulty: "Hard",
    duration: "3-4 hours",
    originalPrice: "₹2,500",
    price: "₹2,000",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    badge: "Top Pick",
    rating: 4.9,
    reviews: 189,
  },
  {
    id: 3,
    title: "Camping",
    icon: <FaCampground className="text-2xl text-green-600" />,
    description: "Sleep under the stars and connect with nature in our camping experiences.",
    difficulty: "Easy",
    duration: "1-2 days",
    originalPrice: "₹4,000",
    price: "₹3,500",
    discount: "13% OFF",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
    badge: "Family",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    title: "Trekking",
    icon: <FaHiking className="text-2xl text-orange-500" />,
    description: "Explore scenic trails and breathtaking landscapes on our treks.",
    difficulty: "Moderate",
    duration: "1-3 days",
    originalPrice: "₹2,800",
    price: "₹2,200",
    discount: "21% OFF",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
    badge: "New",
    rating: 4.6,
    reviews: 198,
  },
  {
    id: 5,
    title: "Water Sports",
    icon: <FaWater className="text-2xl text-blue-500" />,
    description: "Dive into kayaking, swimming, and more thrilling water sports.",
    difficulty: "Easy",
    duration: "1-2 hours",
    originalPrice: "₹1,500",
    price: "₹1,200",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
    badge: "Hot",
    rating: 4.5,
    reviews: 167,
  },
  {
    id: 6,
    title: "Snow Activities",
    icon: <FaSnowflake className="text-2xl text-cyan-400" />,
    description: "Enjoy skiing, snowboarding, and ice climbing in the winter wonderland.",
    difficulty: "Challenging",
    duration: "2-4 days",
    originalPrice: "₹5,000",
    price: "₹4,000",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
    badge: "Winter",
    rating: 4.8,
    reviews: 145,
  },
]

const testimonials = [
  {
    name: "Amit Sharma",
    text: "The adventure activities were beyond my expectations! The guides were professional and the experience was unforgettable.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    activity: "River Rafting",
  },
  {
    name: "Priya Singh",
    text: "Camping under the stars was magical. I felt safe and had so much fun with my friends!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    activity: "Camping",
  },
  {
    name: "Rahul Verma",
    text: "River rafting was a rush of adrenaline! Highly recommend Open Door Expeditions for adventure lovers.",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
    rating: 5,
    activity: "River Rafting",
  },
]

const stats = [
  { icon: <FaUsers className="text-3xl text-orange-500" />, label: "Adventurers", value: "10,000+" },
  { icon: <FaMedal className="text-3xl text-yellow-400" />, label: "Awards", value: "15+" },
  { icon: <FaFire className="text-3xl text-red-500" />, label: "Hot Activities", value: "25+" },
  { icon: <FaBolt className="text-3xl text-blue-400" />, label: "Years Experience", value: "8+" },
]

const whyChoose = [
  {
    icon: <FaCompass className="text-3xl text-orange-500" />,
    title: "Expert Guides",
    desc: "Certified, experienced, and passionate about adventure.",
  },
  {
    icon: <FaStar className="text-3xl text-yellow-400" />,
    title: "Top Rated",
    desc: "Consistently rated 4.9+ by real adventurers.",
  },
  {
    icon: <FaCampground className="text-3xl text-green-600" />,
    title: "Premium Gear",
    desc: "We use only the best and safest equipment.",
  },
]

export default function AdventureActivities() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [likedActivities, setLikedActivities] = useState(new Set())

  const toggleLike = (activityId) => {
    setLikedActivities((prev) => {
      const newLiked = new Set(prev)
      if (newLiked.has(activityId)) {
        newLiked.delete(activityId)
      } else {
        newLiked.add(activityId)
      }
      return newLiked
    })
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-700"
      case "Moderate":
        return "bg-yellow-100 text-yellow-700"
      case "Hard":
        return "bg-orange-100 text-orange-700"
      case "Challenging":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      {/* Hero Section */}
      <div className="relative h-auto min-h-[500px] sm:min-h-[600px] lg:h-[700px] overflow-hidden">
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
                <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-orange-600 text-white rounded-full text-sm font-semibold shadow-lg w-[200px] justify-center">
                  🏔️ Adventure Awaits
                </span>
              </motion.div>

              {/* Main Heading */}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-4">
                  <span className="bg-gradient-to-r from-green-500 via-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-lg">
                    Adventure
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
                    Activities
                  </span>
                </h1>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-sm sm:text-base lg:text-lg text-gray-200 leading-relaxed max-w-[400px] mx-auto lg:mx-0"
              >
                Experience thrilling adventures with our expert guides, top-notch equipment, and a community of passionate explorers.
              </motion.p>

              {/* Safety Badges */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-4 justify-center lg:justify-start"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-900 rounded-full flex items-center justify-center">
                    <FaCompass className="text-green-400 text-sm" />
                  </div>
                  <span className="text-gray-200 font-semibold text-sm">Expert Guides</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-orange-900 rounded-full flex items-center justify-center">
                    <FaMedal className="text-orange-400 text-sm" />
                  </div>
                  <span className="text-gray-200 font-semibold text-sm">Top Rated</span>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 pt-2 items-center lg:items-start"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Start Adventure
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform text-lg" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-orange-400 text-orange-400 rounded-xl font-bold text-lg bg-transparent hover:bg-orange-900/10 transition-all duration-300"
                >
                  View Activities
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
              <div className="relative bg-gray-900/80 rounded-2xl shadow-2xl overflow-hidden border border-gray-800 w-full max-w-[350px] sm:max-w-[400px]">
                <div className="relative h-[450px] sm:h-[500px] overflow-hidden">
                  {/* Hero Image */}
                  <div className="relative h-[200px] sm:h-[240px] overflow-hidden">
                    <img
                      src={activities[0].image || "/placeholder.svg"}
                      alt={activities[0].title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-orange-600 text-white rounded-full text-xs font-bold shadow-lg">
                        {activities[0].badge}
                      </span>
                      <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg">
                        {activities[0].discount}
                      </span>
                    </div>

                    {/* Like Button */}
                    <button
                      onClick={() => toggleLike(activities[0].id)}
                      className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors shadow-lg w-8 h-8 flex items-center justify-center"
                    >
                      <FaHeart
                        className={`text-sm ${likedActivities.has(activities[0].id) ? "text-red-500" : "text-white"}`}
                      />
                    </button>

                    {/* Package Title Overlay */}
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-lg font-bold mb-1 leading-tight">{activities[0].title}</h3>
                      <div className="flex items-center text-sm opacity-90 mb-2">
                        <span className="text-sm">Difficulty: {activities[0].difficulty}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1">
                          <FaClock className="text-xs" />
                          <span>{activities[0].duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaStar className="text-yellow-400 text-xs" />
                          <span className="font-semibold">{activities[0].rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Package Details */}
                  <div className="p-6">
                    <p className="text-gray-100 mb-4 leading-relaxed text-sm line-clamp-2">
                      {activities[0].description}
                    </p>

                    {/* Activity Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-green-900 to-orange-900 text-green-300 rounded-full text-xs font-medium border border-green-800">
                        {activities[0].difficulty}
                      </span>
                      <span className="px-3 py-1 bg-gradient-to-r from-orange-900 to-red-900 text-orange-300 rounded-full text-xs font-medium border border-orange-800">
                        Expert Guided
                      </span>
                    </div>

                    {/* Pricing */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-2xl font-black text-orange-400 leading-none">{activities[0].price}</div>
                        <div className="text-sm text-gray-400 line-through">{activities[0].originalPrice}</div>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-bold text-sm hover:shadow-xl transition-all duration-300 h-11"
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

      {/* Adventure Cards */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Adventure</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            From adrenaline-pumping activities to peaceful nature experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, idx) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-white/10 rounded-2xl overflow-hidden shadow-xl border border-white/20 backdrop-blur-lg transition-all duration-300 group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={activity.image || "/placeholder.svg"}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-orange-500 text-white rounded-full text-xs font-bold shadow-lg">
                  {activity.badge}
                </span>

                {/* Like Button */}
                <button
                  onClick={() => toggleLike(activity.id)}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                >
                  <FaHeart className={`text-lg ${likedActivities.has(activity.id) ? "text-red-500" : "text-white"}`} />
                </button>

                {/* Discount */}
                <span className="absolute top-4 right-16 px-2 py-1 bg-green-500 text-white rounded text-xs font-bold">
                  {activity.discount}
                </span>

                {/* Title and Icon */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  {activity.icon}
                  <span className="font-bold text-lg text-white drop-shadow">{activity.title}</span>
                </div>
              </div>

              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-sm ${i < Math.floor(activity.rating) ? "text-yellow-400" : "text-gray-400"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold">{activity.rating}</span>
                    <span className="text-sm text-white/60">({activity.reviews})</span>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded ${getDifficultyColor(activity.difficulty)}`}
                  >
                    {activity.difficulty}
                  </span>
                </div>

                <p className="text-white/90 mb-4 min-h-[48px]">{activity.description}</p>

                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className="text-white/80">Duration: {activity.duration}</span>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-orange-400">{activity.price}</span>
                      <span className="text-sm text-white/60 line-through">{activity.originalPrice}</span>
                    </div>
                    <span className="text-xs text-white/60">per person</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl hover:bg-orange-600 transition-all font-medium flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Book Now</span>
                  <FaArrowRight />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-white/5 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl font-bold text-center mb-12"
          >
            Why Choose Adventure With Us?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.7 }}
                className="bg-white/10 rounded-2xl p-8 shadow-xl border border-white/20 flex flex-col items-center text-center backdrop-blur-lg hover:bg-white/15 transition-colors"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-white/80">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Masonry Carousel */}
      <div className="container mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-center mb-12"
        >
          What Adventurers Say
        </motion.h2>
        <div className="overflow-x-auto pb-4">
          <div
            className="flex gap-8 snap-x snap-mandatory"
            style={{ minHeight: 340 }}
          >
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`
                  snap-center
                  bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20
                  w-80 min-w-[320px] max-w-xs px-6 py-8 mx-auto
                  flex flex-col items-center text-center
                  ${idx % 2 === 0 ? 'mt-8' : 'mb-8'}
                `}
              >
                <FaQuoteLeft className="text-4xl text-orange-500/20 mb-2" />
                <p className="text-white/90 mb-6 text-lg italic leading-relaxed">{t.text}</p>
                <img
                  src={t.image || "/placeholder.svg"}
                  alt={t.name}
                  className="w-16 h-16 rounded-full border-4 border-orange-500 mb-3 shadow-lg"
                />
                <span className="font-bold text-lg text-orange-400">{t.name}</span>
                <span className="text-base text-orange-300 mb-2">{t.activity}</span>
                <div className="flex items-center mt-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-lg" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-12 text-center text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready for Your Next Adventure?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">Book your spot now and make memories that last a lifetime!</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-orange-500 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg"
            >
              Book Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
