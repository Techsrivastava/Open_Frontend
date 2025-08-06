import React from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaTruck, FaBox, FaRoute, FaTools } from 'react-icons/fa'

const ShippingDelivery = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shipping & Delivery Policy</h1>
          <p className="text-lg text-gray-600">Understanding our delivery process for your convenience</p>
        </div>
        
        <div className="space-y-12">
          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <FaTruck className="text-blue-600 text-xl" />
              </span>
              Trip Confirmation & Documentation
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">
                After booking your trip with Open Door Expeditions, you can expect the following:
              </p>
              <div className="grid gap-4">
                <div className="bg-gray-50 p-4 rounded-lg flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Immediate Confirmation</p>
                    <p className="text-gray-600">Booking confirmation via email and WhatsApp</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Detailed Itinerary</p>
                    <p className="text-gray-600">Complete trip itinerary within 24 hours</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Pre-trip Information</p>
                    <p className="text-gray-600">Information package 7 days before departure</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">4</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Final Details</p>
                    <p className="text-gray-600">Meeting point information 48 hours before departure</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

         

          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <FaRoute className="text-blue-600 text-xl" />
              </span>
              Tracking Your Order
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">
                For physical items, you can track your order through:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">Email Tracking</p>
                  <p className="text-gray-600">Order confirmation with tracking number</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">Account Dashboard</p>
                  <p className="text-gray-600">Track through your Open Door Expeditions account</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">WhatsApp Updates</p>
                  <p className="text-gray-600">Real-time updates on your registered number</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">Direct Tracking</p>
                  <p className="text-gray-600">Link provided in shipping confirmation</p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <FaTools className="text-blue-600 text-xl" />
              </span>
              Trip Equipment & Gear
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">
                For trekking and adventure trips:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">Equipment Pickup</p>
                  <p className="text-gray-600">Available at our Dehradun office</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">Base Camp Delivery</p>
                  <p className="text-gray-600">Gear delivery for group bookings</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">Quality Check</p>
                  <p className="text-gray-600">Sanitization before delivery</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">Return Service</p>
                  <p className="text-gray-600">Pickup service available</p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-[1.02] transition-transform duration-300">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <FaMapMarkerAlt className="text-blue-600 text-xl" />
              </span>
              Contact & Support
            </h2>
            <div className="prose prose-lg">
              <p className="text-gray-600 mb-6">
                For any questions about shipping or delivery:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-4">
                  <FaPhone className="text-blue-600 text-xl" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">+91 9238951305</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <FaEnvelope className="text-blue-600 text-xl" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">info@trippyindia.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <FaClock className="text-blue-600 text-xl" />
                  <div>
                    <p className="font-semibold text-gray-900">Hours</p>
                    <p className="text-gray-600">Monday - Saturday, 9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <FaMapMarkerAlt className="text-blue-600 text-xl" />
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600">Krishn Vatika Residential Society, Doon Divine Phase 3, Dhurankhas, near IT Park, Doon IT Park, Kulhan, Dehradun, Uttarakhand 248001, India</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default ShippingDelivery 