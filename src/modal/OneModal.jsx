"use client"
import { useState } from "react"

export default function TravelModal() {
  const [isOpen, setIsOpen] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryCode: "91",
    travelers: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
  
    try {
      const res = await fetch("https://openbacken-production.up.railway.app/api/leads/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          packageType: selectedCategory,
          travelers: parseInt(formData.travelers),
        }),
      })
  
      const data = await res.json()
  
      if (res.ok) {
        setShowSuccessModal(true)
        setTimeout(() => {
          setShowSuccessModal(false)
          setIsOpen(false)
        }, 3000)
      } else {
        alert("Error: " + data.message)
      }
    } catch (error) {
      console.error("API Error:", error)
      alert("Something went wrong")
    } finally {
      setIsSubmitting(false)
    }
  }
  {showSuccessModal && (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-[99999]">
      <div className="bg-white p-6 rounded-lg shadow-2xl text-center max-w-sm w-full mx-4">
        <img
          src="#"
          alt="Success"
          className="h-20 w-20 mx-auto mb-4"
        />
        <h3 className="text-xl font-bold text-green-600 mb-2">Thank You!</h3>
        <p className="text-gray-700">Your Trip plan has been submitted successfully.</p>
      </div>
    </div>
  )}
  

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 md:p-4 z-[9999]">
      <div className="bg-white rounded-lg md:h-[80%] md:w-[100%] md:max-w-7xl md:max-w-[900px] overflow-hidden relative flex flex-col md:flex-row shadow-2xl z-[9999]">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-3 top-3 md:right-4 md:top-4 text-gray-500 hover:text-gray-700 z-[9999]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Banner */}
        <div className="relative w-full md:w-2/4 h-[160px] md:h-auto">
          <img
            src="#"
            alt="Valley of Flowers"
            className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
          />
        </div>
 
        {/* Form */}
        <div className="p-3 md:p-4 w-full md:w-1/2">
          <h2 className="text-base md:text-2xl font-bold text-center mb-2 md:mb-4">
            Plan Your Trip With Open Door Expeditions
          </h2>

          <form className="space-y-2" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name *"
                required
                className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
              />
            </div>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email (optional)"
              className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
            />

            <div className="grid grid-cols-[auto_1fr] gap-2">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
              >
                <option value="91">🇮🇳 +91</option>
              </select>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="xxxxxxxxxx"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs md:text-sm text-[#0E2D33]">Select Your Yatra Package *</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
                required
              >
                <option value="placeholder">Select a Package</option>
                <option value="1dham">1 Dham Yatra (Kedarnath)</option>
                <option value="2dham">2 Dham Yatra</option>
                <option value="4dham">Char Dham Yatra</option>
                <option value="valleyofflowers">Valley of Flowers Trek</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs md:text-sm text-[#0E2D33]">Number of Travelers *</label>
              <input
                type="number"
                name="travelers"
                value={formData.travelers}
                onChange={handleChange}
                placeholder="Number of People"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0E2D33]"
                required
              />
            </div>

            <div className="w-full flex justify-center">
            <button
  type="submit"
  disabled={isSubmitting}
  className={`bg-[#0E2D33] text-white py-2 px-6 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 mt-2 md:mt-4 ${
    isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#E14B00]'
  }`}
>
  {isSubmitting ? 'Submitting...' : 'Submit Your Trip Plan'}
</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
