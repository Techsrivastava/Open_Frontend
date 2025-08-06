"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { FaUsers, FaHandshake, FaChartLine, FaCalendarAlt, FaMapMarkerAlt, FaStar } from "react-icons/fa"
import Price from "../../Price";

const CorporateTrippySpace = () => {
  const [packages] = useState([
    {
      id: 1,
      title: "Team Building Retreat",
      location: "Rishikesh",
      duration: "3 Days",
      price: 24999,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      activities: ["River Rafting", "Team Games", "Camping", "Bonfire"],
      groupSize: "15-30",
      rating: 4.9,
      reviews: 45
    },
    {
      id: 2,
      title: "Leadership Summit",
      location: "Manali",
      duration: "4 Days",
      price: 34999,
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      activities: ["Workshops", "Trekking", "Meditation", "Strategy Sessions"],
      groupSize: "10-20",
      rating: 4.8,
      reviews: 32
    },
    {
      id: 3,
      title: "Corporate Wellness Retreat",
      location: "Munnar",
      duration: "3 Days",
      price: 29999,
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      activities: ["Yoga", "Nature Walks", "Spa Sessions", "Team Activities"],
      groupSize: "20-40",
      rating: 4.7,
      reviews: 28
    }
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-r from-[#0E2D33] to-[#FF8744]">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Corporate Trippy Space
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Transform your team's dynamics with our curated corporate retreats. 
              Combine adventure, team building, and professional growth in the lap of nature.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <FaUsers className="inline-block mr-2" />
                Team Building
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <FaHandshake className="inline-block mr-2" />
                Customized Programs
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <FaChartLine className="inline-block mr-2" />
                Professional Growth
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Why Choose Us Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Why Choose Corporate Trippy Space?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-[#0E2D33]/10 rounded-lg flex items-center justify-center mb-4">
                <FaUsers className="text-[#0E2D33] text-xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Team Building</h3>
              <p className="text-gray-600">
                Strengthen team bonds through carefully designed activities and challenges.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-[#0E2D33]/10 rounded-lg flex items-center justify-center mb-4">
                <FaHandshake className="text-[#0E2D33] text-xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Customized Programs</h3>
              <p className="text-gray-600">
                Tailored experiences to meet your organization's specific goals and requirements.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-[#0E2D33]/10 rounded-lg flex items-center justify-center mb-4">
                <FaChartLine className="text-[#0E2D33] text-xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Professional Growth</h3>
              <p className="text-gray-600">
                Develop leadership skills and enhance team performance through experiential learning.
              </p>
            </div>
          </div>
        </div>

        {/* Available Programs */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our Corporate Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-[#0E2D33] text-white px-3 py-1 rounded-full text-sm">
                    {pkg.groupSize} People
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
                  <div className="flex items-center text-gray-600 mb-4">
                    <FaMapMarkerAlt className="mr-2" />
                    <span>{pkg.location}</span>
                    <span className="mx-2">•</span>
                    <FaCalendarAlt className="mr-2" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center text-yellow-400">
                      <FaStar />
                      <span className="ml-1 text-gray-800">{pkg.rating}</span>
                    </div>
                    <span className="mx-2 text-gray-400">•</span>
                    <span className="text-gray-600">{pkg.reviews} reviews</span>
                  </div>
                  <div className="mb-4">
                    <Price amountINR={pkg.price} />
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Activities Included:</h4>
                    <div className="flex flex-wrap gap-2">
                      {pkg.activities.map((activity, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    to={`/packages/${pkg.id}`}
                    className="block w-full text-center px-6 py-3 bg-[#0E2D33] text-white rounded-lg hover:bg-[#FF8744] transition-colors font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            What Our Corporate Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Tech Solutions Inc.",
                position: "HR Manager",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
                review: "The team building retreat was perfectly organized. Our team came back more motivated and connected than ever."
              },
              {
                name: "Global Innovations",
                position: "Team Lead",
                image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
                review: "A perfect blend of adventure and professional development. The leadership summit exceeded our expectations."
              },
              {
                name: "Creative Minds",
                position: "CEO",
                image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
                review: "The wellness retreat helped our team recharge and reconnect. Highly recommended for any organization."
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-gray-600">{testimonial.review}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-[#0E2D33] rounded-xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Team?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Let's create a customized corporate retreat that will boost team morale and productivity.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white text-[#0E2D33] rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CorporateTrippySpace 