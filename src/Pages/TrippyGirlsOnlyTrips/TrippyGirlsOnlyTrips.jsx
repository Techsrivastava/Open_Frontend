
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useScroll, useInView } from "framer-motion"
import {
  FaMapMarkerAlt,
  FaUsers,
  FaClock,
  FaTimes,
  FaPhone,
  FaEnvelope,
  FaStar,
  FaHeart,
  FaShieldAlt,
  FaUserFriends,
  FaGem,
  FaArrowRight,
  FaMountain,
  FaAward,
  FaCheckCircle,
} from "react-icons/fa"
import TrippyGirlsTrending from "../../components/PackageSections/TrippyGirlsTrending"
import Banner from "../../components/Banner/Banner"
import Price from "../../Price";

const packagesData = [
  {
    id: 1,
    title: "Manali Adventure Escape",
    location: "Himachal Pradesh",
    duration: "4 Days",
    price: 13999,
    originalPrice: 17999,
    discount: "22% OFF",
    image:
      "https://images.pexels.com/photos/287240/pexels-photo-287240.jpeg?_gl=1*vqzz0g*_ga*MTQ2MDc0NDE1Ny4xNzQ2MjY1MjY4*_ga_8JE65Q40S6*czE3NTE4NzQ3NTMkbzkkZzEkdDE3NTE4NzQ4MDAkajEzJGwwJGgw",
    rating: 4.6,
    reviews: 178,
    groupSize: "8-12",
    badge: "New",
    description: "Adventure-packed getaway with river rafting, paragliding, and mountain exploration.",
    safetyFeatures: ["Certified Instructors", "Safety Gear", "Medical Support"],
    highlights: ["River rafting", "Paragliding"],
    isNew: true,
  },
  {
    id: 2,
    title: "Kedarkantha Winter Trek",
    location: "Uttarakhand",
    duration: "6 Days",
    price: 12999,
    originalPrice: 15999,
    discount: "19% OFF",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 156,
    groupSize: "8-12",
    badge: "Best Seller",
    description: "Experience the magic of trekking in snow with breathtaking views of the Himalayan peaks.",
    safetyFeatures: ["Female Guides", "24/7 Support", "Safe Accommodation"],
    highlights: ["Snow-capped peaks", "Women-only groups"],
    isNew: false,
  },
  {
    id: 3,
    title: "Goa Wellness Retreat",
    location: "South Goa",
    duration: "5 Days",
    price: 16999,
    originalPrice: 21999,
    discount: "23% OFF",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 287,
    groupSize: "6-10",
    badge: "Luxury",
    description: "Rejuvenate your mind and body with yoga, spa treatments, and beachside relaxation.",
    safetyFeatures: ["Female Instructors", "Luxury Accommodation", "Wellness Experts"],
    highlights: ["Yoga sessions", "Spa treatments"],
    isNew: false,
  },
  {
    id: 3,
    title: "Goa Wellness Retreat",
    location: "South Goa",
    duration: "5 Days",
    price: 16999,
    originalPrice: 21999,
    discount: "23% OFF",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 287,
    groupSize: "6-10",
    badge: "Luxury",
    description: "Rejuvenate your mind and body with yoga, spa treatments, and beachside relaxation.",
    safetyFeatures: ["Female Instructors", "Luxury Accommodation", "Wellness Experts"],
    highlights: ["Yoga sessions", "Spa treatments"],
    isNew: false,
  },
]

const achievements = [
  { number: 2500, label: "Happy Travelers", icon: <FaUserFriends /> },
  { number: 150, label: "Destinations", icon: <FaMapMarkerAlt /> },
  { number: 98, label: "Safety Rating", suffix: "%", icon: <FaShieldAlt /> },
  { number: 500, label: "Adventures", icon: <FaMountain /> },
]

const testimonials = [
  {
    name: "Priya Sharma",
    text: "The most empowering experience of my life! I felt safe, supported, and made lifelong friendships.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    trip: "Kedarkantha Winter Trek",
    rating: 5,
    location: "Mumbai",
  },
  {
    name: "Ananya Patel",
    text: "A transformative journey that gave me confidence and beautiful memories.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    trip: "Valley of Flowers Trek",
    rating: 5,
    location: "Delhi",
  },
  {
    name: "Riya Gupta",
    text: "Perfect blend of adventure and comfort. I loved every moment!",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    trip: "Goa Wellness Retreat",
    rating: 5,
    location: "Bangalore",
  },
]

const features = [
  {
    icon: <FaShieldAlt />,
    title: "100% Safe & Secure",
    description: "Your safety is our top priority with certified guides and 24/7 support.",
  },
  {
    icon: <FaUserFriends />,
    title: "Women-Only Groups",
    description: "Connect with like-minded women in a supportive and empowering environment.",
  },
  {
    icon: <FaAward />,
    title: "Expert Guidance",
    description: "Professional female guides with years of experience in adventure travel.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Hassle-Free Booking",
    description: "Easy booking process with flexible payment options and instant confirmation.",
  },
]

// Counter Component
function Counter({ end, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime = null
      const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return (
    <span ref={ref} className="font-bold text-2xl lg:text-3xl text-gray-800">
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function TrippyGirlsOnlyTrips({ children, speed = 4 }) {
  const [showModal, setShowModal] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState("")
  const [likedPackages, setLikedPackages] = useState(new Set())

  const { scrollYProgress } = useScroll()
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    let scrollAmount = 0;

    const scroll = () => {
      if (!carousel) return;

      scrollAmount += speed;
      if (scrollAmount >= carousel.scrollWidth / 2) {
        scrollAmount = 0;
        carousel.scrollLeft = 0;
      } else {
        carousel.scrollLeft = scrollAmount;
      }

      requestAnimationFrame(scroll);
    };

    scroll();
  }, [speed]);


  const toggleLike = (packageId) => {
    setLikedPackages((prev) => {
      const newLiked = new Set(prev)
      if (newLiked.has(packageId)) {
        newLiked.delete(packageId)
      } else {
        newLiked.add(packageId)
      }
      return newLiked
    })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#FF8741] z-[888] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Hero Section */}
      <section className="pt-8 pb-16 ">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[600px]">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-[#FF8741] rounded-full text-sm font-medium border border-orange-200">
                <FaGem className="text-[#FF8741]" />
                Women-Only Adventures
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#191919] leading-tight">
                Empower Your
                <span className="text-[#FF8741]"> Journey</span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                Join our exclusive women-only adventures designed for safety, empowerment, and unforgettable experiences
                across India's most beautiful destinations.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowModal(true)}
                  className="px-8 py-4 bg-[#FF8741] text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 hover:bg-[#e6743a]"
                >
                  Start Your Journey
                  <FaArrowRight className="text-sm" />
                </motion.button>
                <button className="px-8 py-4 border-2 border-[#FF8741] text-[#FF8741] rounded-lg font-semibold hover:bg-orange-50 transition-all">
                  View Adventures
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl text-[#FF8741] mb-2 flex justify-center">{achievement.icon}</div>
                    <Counter end={achievement.number} suffix={achievement.suffix} />
                    <div className="text-sm text-gray-500 mt-1">{achievement.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Featured Package Carousel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Horizontal Carousel */}
              <div className="w-full HorizontalCarousel">
                <div className="relative">
                  <div  ref={carouselRef} className="flex overflow-x-auto scrollbar-hide gap-6 pb-2 md:pt-20 scrollbar-thin scrollbar-thumb-orange-200 scrollbar-track-orange-50 snap-x snap-mandatory ">
                    {packagesData.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="md:min-w-[520px] max-w-xs flex-shrink-0 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 snap-center"
                      >
                        <div className="relative h-48">
                          <img src={pkg.image || "/placeholder.svg"} alt={pkg.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex gap-2">
                            <span className="px-2 py-1 bg-[#FF8741] text-white rounded-full text-xs font-medium">
                              {pkg.badge}
                            </span>
                            <span className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-medium">
                              {pkg.discount}
                            </span>
                          </div>

                          {/* Like Button */}
                          <button
                            onClick={() => toggleLike(pkg.id)}
                            className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                          >
                            <FaHeart className={`text-sm ${likedPackages.has(pkg.id) ? "text-red-500" : "text-white"}`} />
                          </button>

                          {/* Package Info */}
                          <div className="absolute bottom-3 left-3 right-3 text-white">
                            <h3 className="font-bold mb-1">{pkg.title}</h3>
                            <div className="flex items-center text-sm mb-2">
                              <FaMapMarkerAlt className="mr-1" />
                              <span>{pkg.location}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                  <FaClock />
                                  <span>{pkg.duration}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <FaUsers />
                                  <span>{pkg.groupSize}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <FaStar className="text-yellow-400" />
                                <span>{pkg.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-6">
                          <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-2">{pkg.description}</p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {pkg.highlights.map((highlight, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-orange-50 text-[#FF8741] rounded-full text-xs font-medium border border-orange-200"
                              >
                                {highlight}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <Price amountINR={pkg.price} />
                                <span className="text-sm text-gray-500 line-through">
                                  <Price amountINR={pkg.originalPrice} />
                                </span>
                              </div>
                              <span className="text-xs text-gray-500">per person</span>
                            </div>
                            <button
                              onClick={() => {
                                setSelectedPackage(pkg.title)
                                setShowModal(true)
                              }}
                              className="px-4 py-2 bg-[#FF8741] text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm hover:bg-[#e6743a]"
                            >
                              Book Now
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section id="packages" className="py-16 ">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#191919] mb-4">
              Featured
              <span className="text-[#FF8741]"> Adventures</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Carefully curated experiences designed for women who seek adventure, growth, and connection
            </p>
          </motion.div>

         <div className="w-full overflow-x-auto  scrollbar-hide scroll-smooth snap-x snap-mandatory px-2">
  <div className="flex gap-4 w-max">
    {packagesData.map((pkg, index) => (
      <motion.div
        key={pkg.id}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="min-w-[300px] max-w-xs bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 snap-start"
      >
                <div className="relative  h-48">
                  <img src={pkg.image || "/placeholder.svg"} alt={pkg.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2 py-1 bg-[#FF8741] text-white rounded-full text-xs font-medium">
                      {pkg.badge}
                    </span>
                    <span className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-medium">
                      {pkg.discount}
                    </span>
                  </div>

                  {/* Like Button */}
                  <button
                    onClick={() => toggleLike(pkg.id)}
                    className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                  >
                    <FaHeart className={`text-sm ${likedPackages.has(pkg.id) ? "text-red-500" : "text-white"}`} />
                  </button>

                  {/* Package Info */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-bold mb-1">{pkg.title}</h3>
                    <div className="flex items-center text-sm mb-2">
                      <FaMapMarkerAlt className="mr-1" />
                      <span>{pkg.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <FaClock />
                          <span>{pkg.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaUsers />
                          <span>{pkg.groupSize}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaStar className="text-yellow-400" />
                        <span>{pkg.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-2">{pkg.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {pkg.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-orange-50 text-[#FF8741] rounded-full text-xs font-medium border border-orange-200"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Price amountINR={pkg.price} />
                        <span className="text-sm text-gray-500 line-through">
                          <Price amountINR={pkg.originalPrice} />
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">per person</span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedPackage(pkg.title)
                        setShowModal(true)
                      }}
                      className="px-4 py-2 bg-[#FF8741] text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm hover:bg-[#e6743a]"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        </div>
        
      </section>
      <Banner/>
      <section className="py-4 bg-white">
        <TrippyGirlsTrending />
        </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#191919] mb-4">
              What Our
              <span className="text-[#FF8741]"> Travelers Say</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from incredible women who have transformed their lives through our adventures
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-orange-200 mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-[#191919]">{testimonial.name}</h4>
                    <p className="text-[#FF8741] text-sm">{testimonial.trip}</p>
                    <p className="text-gray-500 text-xs">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>

                <p className="text-gray-600 text-sm leading-relaxed italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#FF8741]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Start Your Adventure?</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Join thousands of women who have discovered their strength, made lifelong friendships, and created
              unforgettable memories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowModal(true)}
                className="px-8 py-4 bg-white text-[#FF8741] rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Book Your Trip Now
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-[#FF8741] transition-all">
                View All Adventures
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] shadow-2xl"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-[#191919]">Book Your Adventure</h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <FaTimes className="h-5 w-5" />
                  </button>
                </div>

                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8741] focus:border-transparent transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8741] focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8741] focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-1/3">
                      <label htmlFor="countryCode" className="block text-sm font-medium text-gray-700 mb-2">
                        Code
                      </label>
                      <select
                        id="countryCode"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8741] focus:border-transparent transition-all"
                      >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                    </div>
                    <div className="w-2/3">
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8741] focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="package" className="block text-sm font-medium text-gray-700 mb-2">
                      Select Your Adventure *
                    </label>
                    <select
                      id="package"
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8741] focus:border-transparent transition-all"
                      required
                    >
                      <option value="">Choose your adventure</option>
                      {packagesData.map((pkg) => (
                        <option key={pkg.id} value={pkg.title}>
                          {pkg.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#FF8741] text-white py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:bg-[#e6743a]"
                  >
                    Book My Adventure
                  </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                  <p className="mb-3">Need assistance? We're here to help</p>
                  <div className="flex justify-center space-x-6">
                    <a
                      href="tel:+919876543210"
                      className="flex items-center text-[#FF8741] hover:text-[#e6743a] transition-colors"
                    >
                      <FaPhone className="h-4 w-4 mr-2" /> +91 98765 43210
                    </a>
                    <a
                      href="mailto:info@trippyindia.com"
                      className="flex items-center text-[#FF8741] hover:text-[#e6743a] transition-colors"
                    >
                      <FaEnvelope className="h-4 w-4 mr-2" /> info@trippyindia.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

