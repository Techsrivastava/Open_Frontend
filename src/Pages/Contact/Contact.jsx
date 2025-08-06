"use client"

import { useState, useEffect } from "react"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import SEO from "../../components/SEO/SEO"
import { generateContactPageSEO } from "../../utils/seoUtils"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const seoData = generateContactPageSEO()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    }, 1500)
  }

  return (
    <>
      <SEO {...seoData} />
      <div className="bg-white">
        {/* Hero Section */}
        <section
          className="relative bg-cover bg-center h-[40vh]"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=1200')",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-3xl animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
              <p className="text-xl text-white">
                We&apos;re here to help plan your next adventure. Reach out to our team of travel experts.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information & Form Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Get in Touch</h2>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start">
                    <div className="bg-[#0E2D33]/10 p-3 rounded-full flex-shrink-0 mr-4">
                      <MapPin className="h-6 w-6 text-[#0E2D33]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">Our Location</h3>
                      <p className="text-gray-600">Uttarkashi, Uttarakhand </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-[#0E2D33]/10 p-3 rounded-full flex-shrink-0 mr-4">
                      <Phone className="h-6 w-6 text-[#0E2D33]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">Phone Number</h3>
                      <p className="text-gray-600">+91 7455 059 476</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-[#0E2D33]/10 p-3 rounded-full flex-shrink-0 mr-4">
                      <Mail className="h-6 w-6 text-[#0E2D33]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">Email Address</h3>
                      <p className="text-gray-600">opendoorexpeditions.com</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-[#0E2D33]/10 p-3 rounded-full flex-shrink-0 mr-4">
                      <Clock className="h-6 w-6 text-[#0E2D33]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">Office Hours</h3>
                      <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-gray-600">Saturday: 10:00 AM - 4:00 PM</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="h-80 bg-gray-200 rounded-lg overflow-hidden shadow-md transition-transform duration-500 hover:shadow-lg hover:scale-[1.01]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.1234567890123!2d78.0324!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929c356c888af%3A0x4c3562c032518799!2sKrishn%20Vatika%20Residential%20Society%2C%20Doon%20Divine%20Phase%203%2C%20Near%20IT%20Park%2C%20Dehradun%2C%20Uttarakhand%20248001!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              {/* Contact Form */}
              <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <div className="bg-white rounded-lg shadow-lg p-8 transition-transform duration-500 hover:shadow-xl">
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>

                  {submitted ? (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6 animate-fade-in">
                      <strong className="font-bold">Thank you!</strong>
                      <span className="block sm:inline">
                        {" "}
                        Your message has been sent successfully. We&apos;ll get back to you soon.
                      </span>
                    </div>
                  ) : null}

                  <form onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33] transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33] transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33] transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                          Subject
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33] transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33] transition-colors"
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className={`flex items-center justify-center w-full bg-[#0E2D33] text-white px-6 py-3 rounded-md text-lg font-medium transition-all duration-300 hover:bg-[#ff7a2d] hover:shadow-lg ${isSubmitting ? "opacity-75 cursor-not-allowed" : ""}`}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
     
    </>
  )
}

export default Contact
