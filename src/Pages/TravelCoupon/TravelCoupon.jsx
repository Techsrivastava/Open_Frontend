"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FaGift, FaCopy, FaCheck, FaInfoCircle } from "react-icons/fa"

const TravelCoupon = () => {
  const [copiedCode, setCopiedCode] = useState(null)

  const coupons = [
    {
      id: 1,
      code: "TRIPPY20",
      discount: "20%",
      title: "First Trip Discount",
      description: "Get 20% off on your first trip booking with Open Door Expeditions",
      validUntil: "2024-12-31",
      minBooking: "₹10,000",
      maxDiscount: "₹5,000"
    },
    {
      id: 2,
      code: "WEEKEND15",
      discount: "15%",
      title: "Weekend Getaway",
      description: "Special discount on all weekend trips and treks",
      validUntil: "2024-12-31",
      minBooking: "₹5,000",
      maxDiscount: "₹3,000"
    },
    {
      id: 3,
      code: "GROUP25",
      discount: "25%",
      title: "Group Booking",
      description: "Book for a group of 4 or more and get 25% off",
      validUntil: "2024-12-31",
      minBooking: "₹20,000",
      maxDiscount: "₹10,000"
    }
  ]

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Travel Coupons
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Save big on your next adventure with our exclusive travel coupons
          </p>
        </div>

        {/* How to Use Section */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Use Coupons</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-[#0E2D33]/10 rounded-lg flex items-center justify-center mr-4">
                <span className="text-[#0E2D33] font-bold text-xl">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Choose Your Trip</h3>
                <p className="text-gray-600">Browse and select your preferred trip or trek package</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-12 h-12 bg-[#0E2D33]/10 rounded-lg flex items-center justify-center mr-4">
                <span className="text-[#0E2D33] font-bold text-xl">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Apply Coupon</h3>
                <p className="text-gray-600">Enter the coupon code during checkout</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-12 h-12 bg-[#0E2D33]/10 rounded-lg flex items-center justify-center mr-4">
                <span className="text-[#0E2D33] font-bold text-xl">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Enjoy Savings</h3>
                <p className="text-gray-600">Get instant discount on your booking</p>
              </div>
            </div>
          </div>
        </div>

        {/* Available Coupons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coupons.map((coupon) => (
            <motion.div
              key={coupon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 bg-[#0E2D33]/10 rounded-lg flex items-center justify-center">
                    <FaGift className="text-[#0E2D33] text-2xl" />
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-[#0E2D33]">{coupon.discount}</span>
                    <span className="text-gray-500"> OFF</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{coupon.title}</h3>
                <p className="text-gray-600 mb-4">{coupon.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaInfoCircle className="mr-2" />
                    <span>Valid until: {new Date(coupon.validUntil).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaInfoCircle className="mr-2" />
                    <span>Min. booking: {coupon.minBooking}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaInfoCircle className="mr-2" />
                    <span>Max. discount: {coupon.maxDiscount}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="font-mono font-bold text-gray-800">{coupon.code}</span>
                  <button
                    onClick={() => handleCopyCode(coupon.code)}
                    className="flex items-center text-[#0E2D33] hover:text-[#FF8744] transition-colors"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <FaCheck className="mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <FaCopy className="mr-2" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Terms and Conditions */}
        <div className="mt-12 bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Terms and Conditions</h2>
          <div className="space-y-4 text-gray-600">
            <p>• Coupons are valid for a limited time period as mentioned above</p>
            <p>• Only one coupon can be applied per booking</p>
            <p>• Coupons cannot be combined with other offers</p>
            <p>• The discount will be applied to the base price of the trip</p>
            <p>• Open Door Expeditions reserves the right to modify or cancel any coupon at any time</p>
            <p>• For any queries regarding coupons, please contact our customer support</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TravelCoupon 