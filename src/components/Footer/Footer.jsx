"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowRight,
  Mountain,
  Award,
  Users,
  Shield,
  ExternalLink,
  Heart,
  Star,
  CheckCircle,
} from "lucide-react"
import logo from "../../assets/logo.png"

// Custom Button Component
const Button = ({ children, className = "", variant = "default", size = "default", disabled = false, ...props }) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"

  const variants = {
    default: "bg-orange-500 hover:bg-orange-600 text-white shadow-sm hover:shadow-md focus:ring-orange-500 rounded-lg",
    outline:
      "border border-orange-500 text-orange-500 hover:bg-orange-50 bg-transparent focus:ring-orange-500 rounded-lg",
    ghost: "text-gray-400 hover:text-white hover:bg-gray-800 focus:ring-orange-500 rounded-lg",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  )
}

const Footer = () => {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubscribed(true)
    setIsLoading(false)
    setEmail("")

    // Reset after 3 seconds
    setTimeout(() => setIsSubscribed(false), 3000)
  }

  const aboutLinks = [
    { name: "About Us", href: "/about" },
    { name: "Terms & Conditions", href: "/terms-and-conditions" },
    { name: "Privacy Policies", href: "/privacy-policy" },
    { name: "Cancellation & Refund", href: "/cancellation-refund" },
    { name: "Shipping & Delivery", href: "/shipping-delivery" },
  ]

  const tripLinks = [
   
    { name: "Expeditions", href: "/expeditions" },
    { name: "Treks", href: "/treks" },
    { name: "Spiritual Trips", href: "/spiritual-trips" },
    { name: "Destinations", href: "/destination" },
  ]

  const popularTreks = [
    // { name: "Kedarkantha Trek", href: "#", difficulty: "Easy", rating: 4.8 },
    // { name: "Brahmatal Trek", href: "/treks/brahmatal-trek", difficulty: "Moderate", rating: 4.7 },
    // { name: "Har Ki Dun Trek", href: "/treks/har-ki-dun-trek", difficulty: "Easy", rating: 4.6 },
    // { name: "Valley of Flowers", href: "/treks/valley-of-flowers", difficulty: "Easy", rating: 4.9 },
    // { name: "Roopkund Trek", href: "/treks/roopkund-trek", difficulty: "Challenging", rating: 4.7 },
    // { name: "Kashmir Great Lakes", href: "/treks/kashmir-great-lakes", difficulty: "Moderate", rating: 4.8 },
  ]

  const services = [
    { name: "Trekking Expeditions", icon: <Mountain className="w-4 h-4" /> },
    { name: "Adventure Tours", icon: <Award className="w-4 h-4" /> },
    { name: "Group Bookings", icon: <Users className="w-4 h-4" /> },
    { name: "Safety Equipment", icon: <Shield className="w-4 h-4" /> },
  ]

  const socialLinks = [
    {
      name: "Facebook",
      href: "#",
      icon: <FaFacebook className="h-5 w-5" />,
      color: "hover:text-blue-500",
    },
    {
      name: "Instagram",
      href: "#",
      icon: <FaInstagram className="h-5 w-5" />,
      color: "hover:text-pink-500",
    },
    {
      name: "Twitter",
      href: "#",
      icon: <FaTwitter className="h-5 w-5" />,
      color: "hover:text-blue-400",
    },
    {
      name: "LinkedIn",
      href: "#",
      icon: <FaLinkedin className="h-5 w-5" />,
      color: "hover:text-blue-600",
    },
    {
      name: "YouTube",
      href: "#",
      icon: <FaYoutube className="h-5 w-5" />,
      color: "hover:text-red-500",
    },
  ]

  const stats = [
    { number: "100+", label: "Happy Trekkers" },
    { number: "50+", label: "Destinations" },
    { number: "5+", label: "Years Experience" },
    { number: "98%", label: "Success Rate" },
  ]

  return (
    <>
    

      {/* Main Footer */}
      <footer className="relative bg-gray-900 text-gray-300 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-500 to-red-600 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-500 to-purple-600 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 md:px-6 py-16">
          {/* Overlapping Card Section */}
         

          {/* Stats Section */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 p-8 bg-gray-800/50 backdrop-blur rounded-2xl border border-gray-700 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-scale-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="text-2xl md:text-3xl font-bold text-orange-500 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-1 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Link to="/" className="flex items-center mb-6 group">
              <img
              src={logo}
              alt="Open Door Expeditions Logo"
              width={120}
              height={40}
              className="object-contain"
              priority
            />
              </Link>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Open Door Expeditions is a premier trekking and adventure company offering unforgettable experiences in the most
                beautiful destinations across India.
              </p>

              {/* Services */}
              <div className="space-y-3 mb-6">
                <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Our Services</h4>
                <div className="grid grid-cols-1 gap-2">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-sm text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      <div className="text-orange-500">{service.icon}</div>
                      <span>{service.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-3">
                <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 bg-gray-800 rounded-lg text-gray-400 transition-all duration-300 hover:scale-110 hover:bg-gray-700 ${social.color}`}
                    >
                      {social.icon}
                      <span className="sr-only">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <h3 className="text-white text-lg font-semibold mb-6 flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-orange-500" />
                Quick Links
              </h3>
              <ul className="space-y-3">
                {[...aboutLinks, ...tripLinks.slice(0, 3)].map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-orange-500 transition-all duration-300 flex items-center gap-2 group"
                    >
                      <div className="w-1 h-1 bg-gray-600 rounded-full group-hover:bg-orange-500 transition-colors" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Treks */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
              <h3 className="text-white text-lg font-semibold mb-6 flex items-center gap-2">
                <Mountain className="w-4 h-4 text-orange-500" />
                Popular Treks
              </h3>
              <ul className="space-y-4">
                {popularTreks.map((trek) => (
                  <li key={trek.name}>
                    <Link
                      to={trek.href}
                      className="block p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-all duration-300 group border border-gray-700 hover:border-orange-500/30"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-gray-300 group-hover:text-orange-500 transition-colors font-medium text-sm">
                          {trek.name}
                        </span>
                        <ExternalLink className="w-3 h-3 text-gray-500 group-hover:text-orange-500 transition-colors" />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            trek.difficulty === "Easy"
                              ? "bg-green-900/50 text-green-400"
                              : trek.difficulty === "Moderate"
                                ? "bg-yellow-900/50 text-yellow-400"
                                : "bg-red-900/50 text-red-400"
                          }`}
                        >
                          {trek.difficulty}
                        </span>
                        <div className="flex items-center gap-1 text-gray-400">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span>{trek.rating}</span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.7s" }}>
              <h3 className="text-white text-lg font-semibold mb-6 flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-500" />
                Get In Touch
              </h3>

              {/* Contact Info */}
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 group">
                  <MapPin className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    Uttarkashi Uttarakhand , India
                  </span>
                </li>
                <li className="flex items-center gap-3 group">
                  <Phone className="h-5 w-5 text-orange-500 flex-shrink-0" />
                  <a href="tel:+919528081170" className="text-gray-400 hover:text-orange-500 transition-colors">
                    +91-9528081170 , +91-7455059476
                  </a>
                </li>
                <li className="flex items-center gap-3 group">
                  <Mail className="h-5 w-5 text-orange-500 flex-shrink-0" />
                  <a
                    href="mailto:info@opendoorexpeditons.com"
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    info@opendoorexpeditions.com
                  </a>
                </li>
              </ul>

              {/* Newsletter */}
              <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Send className="w-4 h-4 text-orange-500" />
                  Newsletter
                </h4>
                <p className="text-gray-400 text-sm mb-4">Get updates on new treks and special offers!</p>
                {isSubscribed ? (
                  <div className="flex items-center gap-2 text-green-400 bg-green-900/20 p-3 rounded-lg">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Successfully subscribed!</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 disabled:opacity-50"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Subscribing...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Send className="w-4 h-4" />
                          <span>Subscribe</span>
                        </div>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 pt-8 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-500 text-center md:text-left">
                &copy; {new Date().getFullYear()} <b>Open Door Expeditions.</b> All rights reserved.
              </p>
              <div className="flex flex-wrap gap-6 justify-center md:justify-end">
                <Link
                  to="/terms-and-conditions"
                  className="text-sm text-gray-500 hover:text-orange-500 transition-colors"
                >
                  Terms & Conditions
                </Link>
                <Link to="/privacy-policy" className="text-sm text-gray-500 hover:text-orange-500 transition-colors">
                  Privacy Policy
                </Link>
                <Link
                  to="/cancellation-refund"
                  className="text-sm text-gray-500 hover:text-orange-500 transition-colors"
                >
                  Refund Policy
                </Link>
              </div>
            </div>

           

            {/* Developer Credit */}
            <div className="mt-6 pt-6 border-t border-gray-800 text-center">
              <p className="text-sm text-gray-500">
                Designed and Developed by{" "}
                <a
                  href="https://digitalpracharak.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-500 hover:text-orange-400 transition-colors font-medium inline-flex items-center gap-1 group"
                >
                  Digital Pracharak
                  <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </a>{" "}
                with <Heart className="w-4 h-4 text-red-500 inline mx-1 animate-pulse" /> and passion
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out both;
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out both;
        }
      `}</style>
    </>
  )
}

export default Footer
